import type { PrismaClient, Prisma } from '@prisma/client';

// A candidate must have no active business relationship, pending follow-up or linked records.
// Production use requires an additional review of last inbound contact and legal holds.
export async function reviewRetention(db: PrismaClient, apply = false, onlyId?: string) {
  const cutoff = new Date();
  cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
  const where: Prisma.ProspectWhereInput = {
    id: onlyId,
    source: 'Formulaire site',
    status: 'PERDU',
    convertedClientId: null,
    followUpDate: null,
    updatedAt: { lt: cutoff },
    quotes: { none: {} },
    events: { none: {} },
  };
  return db.$transaction(
    async (tx) => {
      const candidates = await tx.prospect.findMany({
        where,
        select: { id: true },
        orderBy: { updatedAt: 'asc' },
        take: 100,
      });
      let eligible = 0;
      for (const { id } of candidates) {
        const requests = await tx.contactSubmission.findMany({
          where: { prospectId: id },
          select: { status: true, createdAt: true },
        });
        if (!requests.length || requests.some((row) => row.createdAt >= cutoff || row.status !== 'ARCHIVE'))
          continue;
        eligible++;
        if (!apply) continue;
        await tx.notification.deleteMany({
          where: { type: 'contact', link: '/control/prospects?focus=' + id },
        });
        await tx.contactSubmission.deleteMany({ where: { prospectId: id } });
        await tx.prospect.delete({ where: { id } });
      }
      const expired = { identifier: { startsWith: 'okko:budget:' }, expires: { lte: new Date() } };
      const tokens = await tx.verificationToken.count({ where: expired });
      if (apply) await tx.verificationToken.deleteMany({ where: expired });
      return { apply, reviewed: candidates.length, eligible, expiredTokens: tokens };
    },
    { isolationLevel: 'Serializable', timeout: 15000 },
  );
}
