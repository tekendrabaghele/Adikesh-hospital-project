import { NextResponse } from 'next/server';
import { authAdmin } from '@/lib/firebase/admin';
import { cookies } from 'next/headers';
import { isSameOrigin, requestKey, takeRateLimit } from '@/lib/security.mjs';
import prisma from '@/utils/db';

export async function POST(req: Request) {
  const rateLimit = takeRateLimit(`session:${requestKey(req)}`, {
    limit: 10,
    windowMs: 15 * 60 * 1000,
  });
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many sign-in attempts. Please try again later.' },
      {
        status: 429,
        headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  if (!isSameOrigin(req)) {
    return NextResponse.json(
      { error: 'Invalid request origin' },
      { status: 403 }
    );
  }

  try {
    const { idToken } = await req.json();

    if (typeof idToken !== 'string') {
      return NextResponse.json({ error: 'No token provided' }, { status: 400 });
    }

    const decodedToken = await authAdmin.verifyIdToken(idToken, true);
    const uid = decodedToken.uid;

    let user = await prisma.user.findUnique({
      where: { firebase_uid: uid },
    });

    // ponytail: auto-link patient accounts when they use magic link
    if (!user && decodedToken.email) {
      const existingUser = await prisma.user.findUnique({
        where: { email: decodedToken.email },
      });
      
      if (existingUser && existingUser.role === 'PATIENT') {
        user = await prisma.user.update({
          where: { id: existingUser.id },
          data: { firebase_uid: uid },
        });
      } else if (!existingUser) {
        // ponytail: auto-create patient on first magic link login
        const hospital = await prisma.hospital.findFirst();
        if (hospital) {
          user = await prisma.user.create({
            data: {
              firebase_uid: uid,
              email: decodedToken.email,
              name: decodedToken.email.split('@')[0] || 'New Patient',
              mobile_number: '0000000000',
              role: 'PATIENT',
              status: 'ACTIVE',
              hospital_id: hospital.id,
            },
          });
        }
      }
    }

    if (!user || user.status !== 'ACTIVE') {
      return NextResponse.json(
        { error: 'This account is unavailable or not registered.' },
        { status: 401 }
      );
    }

    const expiresIn = 60 * 60 * 24 * 1000;
    const sessionCookie = await authAdmin.createSessionCookie(idToken, {
      expiresIn,
    });

    (await cookies()).set('session', sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: expiresIn / 1000,
    });

    (await cookies()).set('role', user.role, {
      httpOnly: true,
      sameSite: 'strict',
      path: '/',
      maxAge: expiresIn / 1000,
    });

    const redirectMap: Record<string, string> = {
      ADMIN: '/admin/dashboard',
      DOCTOR: '/doctor/dashboard',
      RECEPTIONIST: '/receptionist/dashboard',
      LAB_TECH: '/lab/dashboard',
      PATIENT: '/patient/dashboard',
    };
    const redirect = redirectMap[user.role] ?? '/dashboard';

    return NextResponse.json({ success: true, redirect });
  } catch (error) {
    console.error('Firebase verification error:', error);
    return NextResponse.json(
      { error: 'Unable to sign in with this account.' },
      { status: 401 }
    );
  }
}
