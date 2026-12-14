import { prisma } from '@/lib/db';
import { live } from '@/lib/environment';
import { frenchDay } from './content';
export function canMeasure(req: Request) {
  return (
    live &&
    !!process.env.NEXT_PUBLIC_GA_ID &&
    /(?:^|;\s*)okko-choice-v1=yes(?:;|$)/.test(req.headers.get('cookie') || '')
  );
}
export async function recordMetric(event: 'CTA' | 'LEAD', path: string) {
  const day = frenchDay();
  await prisma.growthMetric.upsert({
    where: { day_path_event: { day, path, event } },
    update: { count: { increment: 1 } },
    create: { day, path, event, count: 1 },
  });
}
