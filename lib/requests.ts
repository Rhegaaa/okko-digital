import { createHmac, randomUUID } from 'node:crypto';
import { prisma } from './db';
import { live } from './environment';

export async function boundedJson(request: Request, limit = 24576): Promise<unknown> {
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('content-type') ?? '')) throw new TypeError();
  const stream = request.body?.getReader();
  if (!stream || Number(request.headers.get('content-length')) > limit) throw new RangeError();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  for (;;) {
    const { done, value } = await stream.read();
    if (done) break;
    limit -= value.byteLength;
    if (limit < 0) {
      await stream.cancel();
      throw new RangeError();
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

// Short-lived, one-use budget tokens. No raw email or IP written to the table.
// The reserved namespace cannot collide with an Auth.js email identifier.
export async function allowAttempt(request: Request, route: 'login' | 'contact' | 'metric', email: string) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error('Missing auth secret');
  const ip = live ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() : 'local';
  const limits = route === 'login' ? [10, 30] : route === 'metric' ? [15, 15] : [4, 12];
  const keys = (route === 'metric' ? [ip || 'unknown'] : [email, ip || 'unknown']).map(
    (value, i) =>
      'okko:budget:' +
      createHmac('sha256', secret)
        .update(route + ':' + i + ':' + value)
        .digest('hex'),
  );
  return prisma.$transaction(async (tx) => {
    // Serialize the short check-and-reserve operation across serverless instances.
    await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext(${'budget:' + route}))`;
    const now = new Date();
    await tx.verificationToken.deleteMany({
      where: { identifier: { startsWith: 'okko:budget:' }, expires: { lte: now } },
    });
    for (const [i, identifier] of keys.entries()) {
      if ((await tx.verificationToken.count({ where: { identifier } })) >= limits[i]) return false;
    }
    await tx.verificationToken.createMany({
      data: keys.map((identifier) => ({
        identifier,
        token: randomUUID(),
        expires: new Date(now.getTime() + 900000),
      })),
    });
    return true;
  });
}
