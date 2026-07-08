import { NextResponse } from 'next/server';
import { authService } from '@/features/auth/services/auth.service';
import { checkRateLimit } from '@/utils/auth/rate-limit';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const mobile = body.mobile || 'unknown';
    
    if (!checkRateLimit(`otp_${mobile}`, 3, 5 * 60 * 1000)) {
      return NextResponse.json({ error: 'Too many OTP requests. Please wait.' }, { status: 429 });
    }

    const result = await authService.sendOTP(body);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
