import { prisma } from '../lib/db';
import { testDatabase } from '../lib/environment';
import { reviewRetention } from '../lib/retention';

if (!testDatabase) throw new Error('Uniquement sur une base de test locale dédiée.');
reviewRetention(prisma, process.argv.includes('--apply-test'))
  .then(console.log)
  .catch(() => {
    console.error('Analyse interrompue.');
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
