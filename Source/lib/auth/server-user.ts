import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { safeAuthAdmin } from '@/lib/firebase/admin';
import prisma from '@/utils/db';

export async function getUser() {
  const sessionCookie = (await cookies()).get('session')?.value;
  if (!sessionCookie) return null;

  try {
    const decodedToken = await safeAuthAdmin.verifySessionCookie(
      sessionCookie,
      true
    );
    const user = await prisma.user.findUnique({
      where: { firebase_uid: decodedToken.uid },
      include: { hospital: true },
    });
    return user?.status === 'ACTIVE' ? user : null;
  } catch (error) {
    // Session cookie is invalid or expired
    return null;
  }
}

export async function requireRole(allowedRoles: string | string[]) {
  const user = await getUser();
  
  if (!user) {
    redirect('/login');
  }

  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  if (!roles.includes(user.role)) {
    redirect('/login'); // or '/unauthorized'
  }

  return user;
}
