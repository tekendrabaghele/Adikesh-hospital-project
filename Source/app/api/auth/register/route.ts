import { NextResponse } from 'next/server';
import { safeAuthAdmin } from '@/lib/firebase/admin';
import {
  isSameOrigin,
  normalizeEmail,
  normalizeMobileNumber,
  normalizeName,
  takeRateLimit,
  requestKey,
} from '@/lib/security.mjs';
import prisma from '@/utils/db';

export async function POST(req: Request) {
  const rateLimit = takeRateLimit(`register:${requestKey(req)}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Too many registration attempts. Please try again later.' },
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

  let firebaseUid: string | undefined;

  try {
    const { idToken, name, mobile_number } = await req.json();
    if (typeof idToken !== 'string') {
      return NextResponse.json(
        { error: 'Please provide valid registration details.' },
        { status: 400 }
      );
    }

    const decodedToken = await safeAuthAdmin.verifyIdToken(idToken, true);
    firebaseUid = decodedToken.uid;
    const normalizedName = normalizeName(name);
    const mobileNumber = normalizeMobileNumber(mobile_number);
    const email = normalizeEmail(decodedToken.email);

    if (!normalizedName || !mobileNumber || !email) {
      return NextResponse.json(
        { error: 'Please provide valid registration details.' },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ firebase_uid: firebaseUid }, { email }] },
    });

    if (existingUser?.firebase_uid === firebaseUid) {
      return NextResponse.json({ success: true });
    }

    if (existingUser) {
      if (!existingUser.firebase_uid) {
        // Link public booked patient to this new auth account
        const updatedUser = await prisma.user.update({
          where: { id: existingUser.id },
          data: {
            firebase_uid: firebaseUid,
            name: normalizedName,
            mobile_number: mobileNumber,
          },
        });
        return NextResponse.json({
          success: true,
          user: { id: updatedUser.id, name: updatedUser.name, role: updatedUser.role },
        });
      }

      await safeAuthAdmin.deleteUser(firebaseUid);
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const hospital = await prisma.hospital.findFirst();
    if (!hospital) {
      return NextResponse.json(
        { error: 'Hospital setup is incomplete. Please contact support.' },
        { status: 503 }
      );
    }

    const user = await prisma.user.create({
      data: {
        firebase_uid: firebaseUid,
        email,
        name: normalizedName,
        mobile_number: mobileNumber,
        role: 'PATIENT',
        status: 'ACTIVE',
        hospital_id: hospital.id,
      },
    });

    return NextResponse.json({
      success: true,
      user: { id: user.id, name: user.name, role: user.role },
    });
  } catch (error) {
    if (firebaseUid) {
      try {
        await safeAuthAdmin.deleteUser(firebaseUid);
      } catch (cleanupError) {
        console.error('Firebase registration cleanup failed:', cleanupError);
      }
    }
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Unable to create your account. Please try again.' },
      { status: 500 }
    );
  }
}
