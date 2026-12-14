import { canMeasure, recordMetric } from '@/lib/growthpilot/metrics';
import { z } from 'zod';
import { prisma } from '@/lib/db';
import { isolated, live } from '@/lib/environment';
import { allowAttempt, boundedJson } from '@/lib/requests';
import { sendContactEmails } from '@/lib/email';
import { SERVICE_LABELS } from '@/lib/constants';

const line = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^[^\r\n\p{Cc}]*$/u);
const form = z
  .object({
    name: line(120).min(2),
    email: z.string().trim().max(200).toLowerCase().pipe(z.email()),
    company: line(160).nullish(),
    phone: line(40)
      .regex(/^[+\d ().-]*$/)
      .nullish(),
    message: z
      .string()
      .trim()
      .min(10)
      .max(5000)
      .refine((s) => !s.includes('\0')),
    projectType: z
      .enum(['PRESENCE_LOCALE', 'SITE_WEB', 'AUTOMATISATION', 'SOLUTION_METIER', 'AUTRE'])
      .default('AUTRE'),
    website: z.literal('').optional(),
  })
  .strict();

export async function POST(request: Request) {
  const parsed = form.safeParse(await boundedJson(request).catch(() => null));
  if (!parsed.success)
    return Response.json(
      { error: 'Vérifiez votre nom, votre e-mail et le message (10 caractères minimum).' },
      { status: 400 },
    );
  if (isolated) return Response.json({ simulation: true });
  const { name, email, projectType, message } = parsed.data;
  const company = parsed.data.company || null;
  const phone = parsed.data.phone || null;
  const data = { name, email, projectType, message, company, phone };
  try {
    if (!(await allowAttempt(request, 'contact', email))) {
      return Response.json(
        { error: 'Trop de demandes. Réessayez dans 15 minutes.' },
        { status: 429, headers: { 'Retry-After': '900' } },
      );
    }
    const result = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${email}))`;
      const duplicate = await tx.contactSubmission.findFirst({
        where: { ...data, createdAt: { gte: new Date(Date.now() - 120000) } },
        select: { id: true },
      });
      if (duplicate) return { id: duplicate.id, duplicate: true };
      const prospect = await tx.prospect.create({
        data: {
          company: company ?? name,
          contactName: name,
          email,
          phone,
          source: 'Formulaire site',
          service: projectType,
          notes: message,
          status: 'NOUVEAU',
        },
      });
      const submission = await tx.contactSubmission.create({ data: { ...data, prospectId: prospect.id } });
      await tx.notification.create({
        data: {
          type: 'contact',
          title: 'Nouvelle demande de contact',
          message: name + ' — ' + SERVICE_LABELS[projectType],
          link: '/control/prospects?focus=' + prospect.id,
        },
      });
      return { id: submission.id, duplicate: false };
    });
    if (live && !result.duplicate) {
      if (canMeasure(request))
        await recordMetric('LEAD', '/contact').catch(() => console.warn('contact.metric.unavailable'));
      const delivery = await sendContactEmails(data).catch(() => null);
      if (!delivery?.admin || !delivery.visitor) console.warn('contact.mail.incomplete', result.id);
    }
    return Response.json({ ok: true, id: result.id });
  } catch {
    console.error('contact.persistence.failed');
    return Response.json(
      { error: 'Enregistrement impossible. Réessayez ou écrivez-nous directement.' },
      { status: 503 },
    );
  }
}
