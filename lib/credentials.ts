import bcrypt from 'bcryptjs';
import { prisma } from './db';
import { isolated } from './environment';
import { allowAttempt } from './requests';

export async function verifyCredentials(email: string, password: string, request: Request) {
  if (isolated || !email || email.length > 254 || !password || password.length > 256) return null;
  if (!(await allowAttempt(request, 'login', email))) return null;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user?.password || user.role !== 'admin' || !(await bcrypt.compare(password, user.password)))
    return null;
  return { id: user.id, email: user.email, name: user.name, role: user.role };
}
