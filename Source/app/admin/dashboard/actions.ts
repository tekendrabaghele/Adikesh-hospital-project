'use server';

import prisma from '@/utils/db';
import { getServerUser } from '@/lib/auth/server-user';
import { revalidatePath } from 'next/cache';
import { authAdmin } from '@/lib/firebase/admin';

export async function removeStaff(formData: FormData) {
  try {
    const admin = await getServerUser();
    if (!admin || admin.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }

    const staffId = formData.get('staff_id') as string;
    if (!staffId) {
      throw new Error('Staff ID is required');
    }

    // Get staff details to find firebase_uid
    const staff = await prisma.user.findUnique({
      where: { id: staffId },
    });

    if (!staff) {
      throw new Error('Staff not found');
    }

    if (staff.hospital_id !== admin.hospital_id) {
      throw new Error('Unauthorized');
    }

    if (staff.role === 'ADMIN') {
      throw new Error('Cannot remove an admin');
    }

    // Delete from Firebase Auth
    if (staff.firebase_uid) {
      try {
        await authAdmin.deleteUser(staff.firebase_uid);
      } catch (authError: any) {
        if (authError.code !== 'auth/user-not-found') {
          console.error('Failed to delete user from Firebase Auth:', authError);
        }
      }
    }

    // Delete related appointments and reports to satisfy foreign key constraints
    await prisma.appointment.deleteMany({
      where: {
        OR: [{ doctor_id: staffId }, { patient_id: staffId }],
      },
    });

    await prisma.report.deleteMany({
      where: {
        OR: [{ patient_id: staffId }, { uploaded_by: staffId }],
      },
    });

    // Delete from Database
    await prisma.user.delete({
      where: { id: staffId },
    });

    revalidatePath('/admin/dashboard');
  } catch (error: any) {
    throw new Error(error.message || 'Failed to remove staff member');
  }
}
