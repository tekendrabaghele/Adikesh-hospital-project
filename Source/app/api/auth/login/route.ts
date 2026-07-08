import { NextResponse } from 'next/server';
import { authService } from '@/features/auth/services/auth.service';
import { setAuthCookies } from '@/utils/auth/cookies';
import { checkRateLimit } from '@/utils/auth/rate-limit';

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    if (!checkRateLimit(`login_${ip}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: 'Too many login attempts. Please try again later.' }, { status: 429 });
    }

    const body = await req.json();
    const result = await authService.login(body);
    
    await setAuthCookies(result.accessToken, result.refreshToken);

    return NextResponse.json({
      success: true,
      data: { user: result.user }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
