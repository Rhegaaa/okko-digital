import { geminiStatus } from '@/lib/growthpilot/gemini';
import { GROWTH_RELEASE } from '@/lib/growthpilot/content';
import { frenchDay } from '@/lib/growthpilot/content';

import { adminPage } from '@/lib/admin-api';
import { prisma } from '@/lib/db';

import { toPlain } from '@/lib/serialize';
import { GrowthDashboard } from '@/components/admin/growthpilot-dashboard';
export const dynamic = 'force-dynamic';
export default async function GrowthPage() {
  await adminPage();
  const [state, articles, opportunities, backlinks, runs, metrics, snapshot, provider, calibration] =
    await Promise.all([
      prisma.growthState.findUniqueOrThrow({ where: { id: 'okko' } }),
      prisma.growthArticle.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
      prisma.growthOpportunity.findMany({ orderBy: [{ priority: 'desc' }, { createdAt: 'asc' }], take: 100 }),
      prisma.growthBacklink.findMany({ orderBy: { createdAt: 'desc' }, take: 100 }),
      prisma.growthRun.findMany({ orderBy: { startedAt: 'desc' }, take: 30 }),
      prisma.growthMetric.findMany({
        where: { day: { gte: new Date(new Date().getTime() - 30 * 86400000).toISOString().slice(0, 10) } },
      }),
      prisma.growthSnapshot.findUnique({ where: { id: 'gsc' } }),
      geminiStatus(),
      prisma.growthSnapshot.findUnique({ where: { id: 'release:' + GROWTH_RELEASE } }),
    ]);
  const next = new Date(frenchDay() + 'T12:00:00Z');
  const planned = opportunities.map((o) => {
    if (o.status !== 'NEW') return o;
    do {
      next.setUTCDate(next.getUTCDate() + 1);
    } while (![1, 3, 5].includes(next.getUTCDay()));
    return { ...o, scheduledFor: next.toISOString().slice(0, 10) };
  });
  return (
    <GrowthDashboard
      {...toPlain({
        state,
        articles,
        opportunities: planned,
        backlinks,
        runs,
        metrics,
        snapshot,
        provider: { ...provider, calibrated: !!calibration },
      })}
    />
  );
}
