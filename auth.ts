import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { verifyCredentials } from '@/lib/credentials';
import { live } from '@/lib/environment';
import { prisma } from '@/lib/db';

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt', maxAge: 8 * 3600 },
  pages: { signIn: '/control/connexion', error: '/control/connexion' },
  cookies: {
    state: {
      name: 'authjs.state',
      options: { httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV === 'production' },
    },
    pkceCodeVerifier: {
      name: 'authjs.pkce.code_verifier',
      options: { httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV === 'production' },
    },
  },
  providers: [
    ...(live
      ? [
          Google({
            clientId: process.env.GOOGLE_CLIENT_ID ?? '',
            clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
    Credentials({
      name: 'Identifiants',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Mot de passe', type: 'password' },
      },
      async authorize(credentials, request) {
        const email = String(credentials?.email ?? '')
          .trim()
          .toLowerCase();
        const password = String(credentials?.password ?? '');
        return verifyCredentials(email, password, request);
      },
    }),
  ],
  callbacks: {
    // Le back-office est privé : la connexion Google n'est acceptée que pour un
    // compte administrateur déjà présent en base (email vérifié côté Google).
    async signIn({ account, profile }) {
      if (account?.provider !== 'google') return true;
      const email = String(profile?.email ?? '')
        .trim()
        .toLowerCase();
      const verified = (profile as { email_verified?: boolean } | null)?.email_verified === true;
      if (!email || !verified) {
        console.warn('[auth] Connexion Google refusée : email absent ou non vérifié.');
        return false;
      }
      const existing = await prisma.user.findUnique({ where: { email }, select: { id: true, role: true } });
      if (existing?.role !== 'admin') {
        console.warn('auth.google.denied');
        return false;
      }
      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = (user as { id: string }).id;
        token.role = (user as { role?: string }).role ?? '';
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = String(token?.id ?? '');
        session.user.role = (token?.role as string | undefined) ?? '';
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      if (url.startsWith('/')) return `${baseUrl}${url}`;
      if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    },
  },
});
