import { cookies } from 'next/headers';
import { authAdmin } from '@/lib/firebase/admin';
import prisma from '@/utils/db';

export async function getServerUser() {
  const sessionCookie = (await cookies()).get('session')?.value;
  if (!sessionCookie) return null;

  try {
    const decodedToken = await authAdmin.verifySessionCookie(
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
