import { verifyCredentials } from '@/lib/credentials';
import { boundedJson } from '@/lib/requests';

export async function POST(request: Request) {
  const body = (await boundedJson(request, 4096).catch(() => null)) as Record<string, unknown> | null;
  if (typeof body?.email !== 'string' || typeof body.password !== 'string') {
    return Response.json({ success: false, message: 'Email et mot de passe requis.' }, { status: 400 });
  }
  try {
    const user = await verifyCredentials(body.email.trim().toLowerCase(), body.password, request);
    return user
      ? Response.json({ success: true, user })
      : Response.json({ success: false, message: 'Connexion refusée.' }, { status: 401 });
  } catch {
    return Response.json({ success: false, message: 'Service indisponible.' }, { status: 503 });
  }
}
