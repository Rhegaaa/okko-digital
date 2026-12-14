import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { requireAdmin, unauthorized, serverError } from '@/lib/admin-api';

export const dynamic = 'force-dynamic';

/** Convertit un prospect gagné en client (idempotent). */
export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return unauthorized();
  const { id } = await params;
  try {
    return await prisma.$transaction(async tx => {
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${id}))`;
      const p = await tx.prospect.findUnique({ where: { id } });
      if (!p) return NextResponse.json({ error: 'Introuvable' }, { status: 404 });
      if (p.convertedClientId) {
        const existing = await tx.client.findUnique({ where: { id: p.convertedClientId } });
        if (existing) return NextResponse.json({ clientId: existing.id, alreadyConverted: true });
      }
      const client = await tx.client.create({
        data: {
          company: p.company,
          contactName: p.contactName,
          email: p.email,
          phone: p.phone,
          services: p.service && p.service !== 'AUTRE' ? [p.service] : [],
          notes: p.notes,
          status: 'ACTIF',
        },
      });
      await tx.prospect.update({ where: { id }, data: { status: 'GAGNE', convertedClientId: client.id } });
      await tx.quote.updateMany({ where: { prospectId: id, clientId: null }, data: { clientId: client.id } });
      await tx.contactSubmission.updateMany({ where: { prospectId: id }, data: { status: 'CONVERTI' } });
      return NextResponse.json({ clientId: client.id });
    });
  } catch (e) {
    return serverError(e);
  }
}
