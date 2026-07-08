import { NextResponse } from 'next/server';
import { authService } from '@/features/auth/services/auth.service';
import { setAuthCookies } from '@/utils/auth/cookies';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await authService.verifyOTP(body);
    
    await setAuthCookies(result.accessToken, result.refreshToken);

    return NextResponse.json({
      success: true,
      data: { user: result.user }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
