import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { prisma } from '../lib/db';
import { testDatabase } from '../lib/environment';
import { POST } from '../app/api/contact/route';
import { verifyCredentials } from '../lib/credentials';
import { reviewRetention } from '../lib/retention';
import { validDocumentKey, validUpload } from '../lib/s3';
import { sendContactEmails } from '../lib/email';
import bcrypt from 'bcryptjs';

if (!testDatabase || process.env.VERCEL || process.env.RESEND_API_KEY || process.env.DATABASE_URL)
  throw new Error('Local test environment required');
process.env.AUTH_SECRET = randomUUID();
const email = randomUUID() + '@example.test';
const form = { name: 'Entreprise test', email, projectType: 'SITE_WEB', message: 'Un devis pour mon site.' };
function request(data: unknown) {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

test('Invalid input, honeypot, length and format rejected before persistence', async () => {
  for (const bad of [
    { name: [] },
    { website: 'test' },
    { projectType: 'unknown' },
    { message: 'short' },
    { email: 'incorrect' },
    { message: 'a'.repeat(25000) },
  ])
    assert.equal((await POST(request({ ...form, ...bad }))).status, 400);
  assert.equal(await prisma.contactSubmission.count({ where: { email } }), 0);
});
test('Concurrent duplicates, durable rate limit, atomic CRM writes and retention safeguards', async () => {
  const results = await Promise.all([POST(request(form)), POST(request(form))]);
  const [a, b] = await Promise.all(results.map((r) => r.json()));
  assert.ok(a.ok && a.id === b.id);
  const matches = await prisma.prospect.findMany({ where: { email } });
  assert.equal(matches.length, 1);
  const id = matches[0].id;
  const link = '/control/prospects?focus=' + id;
  assert.equal(await prisma.contactSubmission.count({ where: { email, prospectId: id } }), 1);
  assert.equal(await prisma.notification.count({ where: { link } }), 1);
  for (const expected of [200, 200, 429]) assert.equal((await POST(request(form))).status, expected);
  const old = new Date('2020-01-01');
  await prisma.prospect.update({ where: { id }, data: { updatedAt: old, status: 'PERDU' } });
  await reviewRetention(prisma, true, id);
  assert.ok(await prisma.prospect.findUnique({ where: { id } }));
  await prisma.contactSubmission.update({ where: { id: a.id }, data: { status: 'ARCHIVE', createdAt: old } });
  assert.ok((await reviewRetention(prisma, false, id)).eligible > 0);
  assert.ok(await prisma.prospect.findUnique({ where: { id } }));
  await reviewRetention(prisma, true, id);
  assert.equal(await prisma.prospect.findUnique({ where: { id } }), null);
  assert.equal(await prisma.notification.count({ where: { link } }), 0);
  assert.equal(await prisma.contactSubmission.count({ where: { email } }), 0);
});
test('Non-admin denied, admin admitted, revoked role rechecked', async () => {
  const password = randomUUID();
  const user = await prisma.user.create({
    data: { email, password: await bcrypt.hash(password, 10), role: 'reader' },
  });
  try {
    assert.equal(await verifyCredentials(email, password, request({})), null);
    await prisma.user.update({ where: { id: user.id }, data: { role: 'admin' } });
    assert.equal((await verifyCredentials(email, password, request({})))?.id, user.id);
    await prisma.user.update({ where: { id: user.id }, data: { role: 'reader' } });
    assert.equal(await verifyCredentials(email, password, request({})), null);
  } finally {
    await prisma.user.delete({ where: { id: user.id } });
  }
});
test('Storage path and media boundaries', () => {
  assert.equal(validDocumentKey('uploads/123-file.pdf'), true);
  assert.equal(validDocumentKey('other/file.pdf'), false);
  assert.equal(validUpload('application/pdf', 400), true);
  assert.equal(validUpload('text/html', 400), false);
  assert.equal(validUpload('image/png', 26 * 1024 * 1024), false);
});
test('Resend rejection, timeout and success without outgoing requests', async () => {
  const original = global.fetch;
  process.env.RESEND_API_KEY = 'local-mock';
  try {
    for (const result of ['rejected', 'timeout', 'sent']) {
      global.fetch = async () => {
        if (result === 'timeout') throw new DOMException('timeout', 'TimeoutError');
        return result === 'sent'
          ? Response.json({ id: 'local' })
          : Response.json({ message: 'refused' }, { status: 422 });
      };
      assert.deepEqual(await sendContactEmails(form), {
        admin: result === 'sent',
        visitor: result === 'sent',
      });
    }
  } finally {
    global.fetch = original;
    delete process.env.RESEND_API_KEY;
  }
});
test.after(async () => {
  await prisma.$disconnect();
});

import Stripe from 'stripe';
import { stripeWebhook } from '../lib/stripe-webhook';

test('Signed Stripe fixtures, invalid signature, rollback and replay', async () => {
  const stripe = new Stripe('sk_test_fixture');
  const secret = randomUUID();
  const id = 'evt_' + randomUUID();
  const invoice = 'in_' + randomUUID();
  async function send(valid: boolean, complete: boolean) {
    const payload = JSON.stringify({
      id,
      type: 'invoice.paid',
      data: { object: { id: complete ? invoice : undefined, status: 'paid', amount_paid: 3200 } },
    });
    const signature = stripe.webhooks.generateTestHeaderString({
      payload,
      secret: valid ? secret : randomUUID(),
    });
    const request = new Request('http://localhost/api/webhooks/stripe', {
      method: 'POST',
      headers: { 'stripe-signature': signature },
      body: payload,
    });
    return stripeWebhook(request, stripe, secret);
  }
  assert.equal((await send(false, true)).status, 400);
  assert.equal((await send(true, false)).status, 503);
  assert.equal(await prisma.stripeEvent.count({ where: { id } }), 0);
  assert.equal((await send(true, true)).status, 200);
  assert.ok((await (await send(true, true)).json()).duplicate);
  assert.equal(await prisma.payment.count({ where: { stripeInvoiceId: invoice } }), 1);
});
