import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

import { requireAdmin } from '@/lib/admin-api';
import { boundedJson } from '@/lib/requests';
import { isolated } from '@/lib/environment';
import { timingSafeEqual } from 'node:crypto';

export async function POST(request: Request) {
  try {
    const secret = process.env.OKKO_BOOTSTRAP_TOKEN;
    const token = new TextEncoder().encode(request.headers.get('authorization') || '');
    const expected = new TextEncoder().encode('Bearer ' + secret);
    const bootstrap = Boolean(
      secret && secret.length >= 32 && token.length === expected.length && timingSafeEqual(token, expected),
    );
    const denied = () => Response.json({ success: false, message: 'Inscriptions fermées.' }, { status: 403 });
    if (isolated || (!bootstrap && !(process.env.ALLOW_SIGNUP === 'true' && (await requireAdmin()))))
      return denied();
    const body = (await boundedJson(request, 4096).catch(() => null)) as Record<string, unknown> | null;
    const email = String(body?.email ?? '')
      .trim()
      .toLowerCase();
    const password = String(body?.password ?? '');
    const name = body?.name ? String(body.name) : null;

    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ success: false, message: 'Adresse email invalide.' }, { status: 400 });
    }
    if (password.length < 12 || Buffer.byteLength(password) > 72) {
      return NextResponse.json(
        {
          success: false,
          message: 'Le mot de passe doit contenir au moins 12 caractères et 72 octets maximum.',
        },
        { status: 400 },
      );
    }

    const hash = await bcrypt.hash(password, 12);
    const user = await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtext('okko:signup'))`;
      if (bootstrap && (await tx.user.count())) return null;
      return tx.user.create({ data: { email, password: hash, name, role: 'admin' } });
    });
    if (!user) return denied();
    return NextResponse.json({ success: true, user: { id: user.id, email: user.email } }, { status: 201 });
  } catch {
    console.error('signup.failed');
    return NextResponse.json({ success: false, message: 'Erreur serveur.' }, { status: 500 });
  }
}
