import { NextResponse } from 'next/server';
import { cache } from 'react';
import { redirect } from 'next/navigation';
import { prisma } from './db';
import { isolated } from './environment';
import { boundedJson } from './requests';
import { auth } from '@/auth';

export const requireAdmin = cache(async () => {
  if (isolated) return null;
  const session = await auth();
  if (!session?.user?.id) return null;
  const current = await prisma.user.findUnique({ where: { id: session.user.id }, select: { role: true } });
  return current?.role === 'admin' ? session : null;
});

export async function adminPage() {
  const session = await requireAdmin();
  if (!session) redirect('/control/connexion');
  return session;
}

export function unauthorized() {
  return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
}

export function badRequest(message = 'Requête invalide') {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function serverError(error: unknown, message = 'Erreur serveur') {
  console.error(message, error instanceof Error ? error.name : 'unknown');
  return NextResponse.json({ error: message }, { status: 500 });
}

export async function readJson(request: Request): Promise<Record<string, any>> {
  try {
    const b = (await boundedJson(request, 65536)) as Record<string, unknown>;
    return b && typeof b === 'object' ? b : {};
  } catch {
    return {};
  }
}

/* ---- Petits parseurs sûrs ---- */
export const str = (v: unknown, max = 2000): string | undefined =>
  v === undefined
    ? undefined
    : String(v ?? '')
        .trim()
        .slice(0, max);
export const strOrNull = (v: unknown, max = 2000): string | null | undefined => {
  if (v === undefined) return undefined;
  const s = String(v ?? '')
    .trim()
    .slice(0, max);
  return s ? s : null;
};
export const dateOrNull = (v: unknown): Date | null | undefined => {
  if (v === undefined) return undefined;
  if (v === null || v === '') return null;
  const d = new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d;
};
export const intOrNull = (v: unknown): number | null | undefined => {
  if (v === undefined) return undefined;
  if (v === null || v === '') return null;
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? n : null;
};
export const bool = (v: unknown): boolean | undefined =>
  v === undefined ? undefined : v === true || v === 'true' || v === 1 || v === '1';
export const enumOf = (v: unknown, allowed: string[], fallback?: string): string | undefined => {
  if (v === undefined) return fallback;
  const s = String(v ?? '');
  return allowed.includes(s) ? s : fallback;
};
export const enumArray = (v: unknown, allowed: string[]): string[] | undefined => {
  if (v === undefined) return undefined;
  const arr = Array.isArray(v) ? v : [];
  return arr.map((x) => String(x)).filter((x) => allowed.includes(x));
};

/** Retire les clés undefined (pour les PATCH partiels). */
export function compact<T extends Record<string, any>>(obj: T): Partial<T> {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(obj ?? {})) if (v !== undefined) out[k] = v;
  return out as Partial<T>;
}
