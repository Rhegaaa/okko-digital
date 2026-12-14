import { live, testDatabase } from './environment';
import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  (live
    ? new PrismaClient()
    : new PrismaClient({ datasourceUrl: testDatabase ?? 'postgresql://disabled@127.0.0.1:1/disabled' }));

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
