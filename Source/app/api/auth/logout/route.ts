import { NextResponse } from 'next/server';
import { authService } from '@/features/auth/services/auth.service';
import { clearAuthCookies } from '@/utils/auth/cookies';
import { verifyToken } from '@/utils/auth/jwt';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (accessToken) {
      const payload = await verifyToken(accessToken);
      if (payload && payload.sessionId) {
        await authService.logout(payload.sessionId);
      }
    }

    await clearAuthCookies();
    return NextResponse.json({ success: true });
  } catch (error) {
    await clearAuthCookies();
    return NextResponse.json({ success: true });
  }
}
