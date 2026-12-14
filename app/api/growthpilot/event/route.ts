import { z } from 'zod';
import { canMeasure, recordMetric } from '@/lib/growthpilot/metrics';
import { allowAttempt, boundedJson } from '@/lib/requests';
import { SITE } from '@/lib/constants';
import { getSeoPage } from '@/lib/seo-pages-data';
import { growthBySlug } from '@/lib/growthpilot/public';
export async function POST(req: Request) {
  if (!canMeasure(req) || req.headers.get('origin') !== SITE.url) return new Response(null, { status: 403 });
  const body = await boundedJson(req, 512).catch(() => null);
  const parsed = z.object({ event: z.literal('CTA'), path: z.string().max(120) }).safeParse(body);
  if (!parsed.success) return new Response(null, { status: 400 });
  const { path } = parsed.data;
  if (!(await allowAttempt(req, 'metric', ''))) return new Response(null, { status: 429 });
  if (!getSeoPage(path) && !(path.startsWith('/guides/') && (await growthBySlug(path.slice(8)))))
    return new Response(null, { status: 400 });
  await recordMetric('CTA', path);
  return new Response(null, { status: 204 });
}
