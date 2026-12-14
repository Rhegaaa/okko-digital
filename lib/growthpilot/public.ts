import { cache } from 'react';
import { prisma } from '@/lib/db';
import { isolated } from '@/lib/environment';

const published = { status: { in: ['PUBLISHED', 'VERIFYING'] }, publishedAt: { not: null } };
export async function publishedGrowth() {
  if (isolated) return [];
  return prisma.growthArticle.findMany({
    where: published,
    select: { slug: true, title: true, description: true, publishedAt: true, updatedAt: true },
    orderBy: { publishedAt: 'desc' },
  });
}
export const growthBySlug = cache(async (slug: string) => {
  if (isolated || !/^[a-z0-9-]{1,100}$/.test(slug)) return null;
  return prisma.growthArticle.findFirst({
    where: { slug, ...published },
    include: { opportunity: { select: { commercialPath: true } } },
  });
});
