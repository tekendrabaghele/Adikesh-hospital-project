import { NextResponse } from 'next/server';
import { getServerUser } from '@/lib/auth/server-user';
import prisma from '@/utils/db';
import { authAdmin } from '@/lib/firebase/admin';
import {
  isSameOrigin,
  isStaffRole,
  isStrongPassword,
  normalizeEmail,
  normalizeMobileNumber,
  normalizeName,
} from '@/lib/security.mjs';

export async function POST(req: Request) {
  if (!isSameOrigin(req)) {
    return NextResponse.json(
      { error: 'Invalid request origin' },
      { status: 403 }
    );
  }

  let firebaseUid: string | undefined;

  try {
    const admin = await getServerUser();
    if (!admin || admin.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { email, password, name, mobile_number, role } = await req.json();
    const normalizedEmail = normalizeEmail(email);
    const normalizedName = normalizeName(name);
    const mobileNumber = normalizeMobileNumber(mobile_number);

    if (!normalizedEmail) {
      return NextResponse.json({ error: 'Invalid email address.' }, { status: 400 });
    }
    if (!normalizedName) {
      return NextResponse.json({ error: 'Invalid name (2-100 characters, no special chars).' }, { status: 400 });
    }
    if (!mobileNumber) {
      return NextResponse.json({ error: 'Mobile number must be exactly 10 digits.' }, { status: 400 });
    }
    if (!isStrongPassword(password)) {
      return NextResponse.json({ error: 'Password must be at least 12 chars and include uppercase, lowercase, number, and special character.' }, { status: 400 });
    }
    if (!isStaffRole(role)) {
      return NextResponse.json({ error: 'Invalid role selected.' }, { status: 400 });
    }

    const firebaseUser = await authAdmin.createUser({
      email: normalizedEmail,
      password,
      displayName: normalizedName,
    });
    firebaseUid = firebaseUser.uid;

    const dbUser = await prisma.user.create({
      data: {
        firebase_uid: firebaseUid,
        email: normalizedEmail,
        name: normalizedName,
        mobile_number: mobileNumber,
        role,
        status: 'ACTIVE',
        hospital_id: admin.hospital_id,
      },
    });

    return NextResponse.json({ success: true, user: dbUser });
  } catch (error) {
    if (firebaseUid) {
      try {
        await authAdmin.deleteUser(firebaseUid);
      } catch (cleanupError) {
        console.error('Firebase staff cleanup failed:', cleanupError);
      }
    }
    console.error('Admin user creation error:', error);
    return NextResponse.json(
      { error: 'Unable to create the staff account.' },
      { status: 500 }
    );
  }
}
