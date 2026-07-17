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

    if (
      !normalizedEmail ||
      !normalizedName ||
      !mobileNumber ||
      !isStrongPassword(password) ||
      !isStaffRole(role)
    ) {
      return NextResponse.json(
        {
          error:
            'Please provide valid staff details and a strong temporary password.',
        },
        { status: 400 }
      );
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
