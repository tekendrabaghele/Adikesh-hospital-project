import { NextResponse } from 'next/server';
import { authService } from '@/features/auth/services/auth.service';
import { setAuthCookies, clearAuthCookies } from '@/utils/auth/cookies';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('refreshToken')?.value;

    if (!refreshToken) {
      return NextResponse.json({ success: false, error: 'No refresh token' }, { status: 401 });
    }

    const result = await authService.refreshToken(refreshToken);
    await setAuthCookies(result.accessToken, result.refreshToken);

    return NextResponse.json({
      success: true,
      data: { user: result.user }
    });
  } catch (error: any) {
    await clearAuthCookies();
    return NextResponse.json({ success: false, error: 'Session expired. Please log in again.' }, { status: 401 });
  }
}
