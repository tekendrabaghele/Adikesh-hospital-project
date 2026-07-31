'use server';

import prisma from '@/utils/db';
import { getUser } from '@/lib/auth/server-user';
import { revalidatePath } from 'next/cache';
import { safeAuthAdmin } from '@/lib/firebase/admin';

export async function removeStaff(formData: FormData) {
  try {
    const admin = await getUser();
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
        await safeAuthAdmin.deleteUser(staff.firebase_uid);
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

import { isStaffRole } from '@/lib/security.mjs';

export async function updateStaff(formData: FormData) {
  try {
    const admin = await getUser();
    if (!admin || admin.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }

    const staffId = formData.get('staff_id') as string;
    const name = formData.get('name') as string;
    const mobile = formData.get('mobile_number') as string;
    const newRole = formData.get('role') as string;
    const password = formData.get('password') as string;

    if (!staffId || !name || !mobile || !newRole) {
      throw new Error('Missing required fields');
    }

    if (!isStaffRole(newRole)) {
      throw new Error('Invalid role specified');
    }

    const staff = await prisma.user.findUnique({
      where: { id: staffId },
    });

    if (!staff || staff.hospital_id !== admin.hospital_id || staff.role === 'ADMIN') {
      throw new Error('Unauthorized or invalid staff member');
    }

    // Update Firebase Auth if they exist there
    if (staff.firebase_uid) {
      const updateData: any = {
        displayName: name,
      };
      // Only update password if a new one is provided
      if (password && password.trim() !== '') {
        updateData.password = password;
      }
      try {
        await safeAuthAdmin.updateUser(staff.firebase_uid, updateData);
      } catch (authError) {
        console.error('Firebase update failed:', authError);
        throw new Error('Failed to update credentials in authentication system');
      }
    }

    // Update Database
    await prisma.user.update({
      where: { id: staffId },
      data: {
        name,
        mobile_number: mobile,
        role: newRole,
      },
    });

    revalidatePath('/admin/dashboard');
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update staff member');
  }
}

export async function updatePatient(formData: FormData) {
  try {
    const admin = await getUser();
    if (!admin || admin.role !== 'ADMIN') {
      throw new Error('Unauthorized');
    }

    const patientId = formData.get('patient_id') as string;
    const name = formData.get('name') as string;
    const mobile = formData.get('mobile_number') as string;
    const email = formData.get('email') as string | null;
    const gender = formData.get('gender') as string | null;
    const ageStr = formData.get('age') as string | null;
    let age: number | null = null;
    if (ageStr && !isNaN(parseInt(ageStr, 10))) {
      age = parseInt(ageStr, 10);
    }

    if (!patientId || !name || !mobile) {
      throw new Error('Missing required fields');
    }

    const patient = await prisma.user.findUnique({
      where: { id: patientId },
    });

    if (!patient || patient.hospital_id !== admin.hospital_id || patient.role !== 'PATIENT') {
      throw new Error('Unauthorized or invalid patient');
    }

    // Update Firebase Auth if they exist there
    if (patient.firebase_uid) {
      try {
        const updateData: any = { displayName: name };
        if (email) updateData.email = email;
        await safeAuthAdmin.updateUser(patient.firebase_uid, updateData);
      } catch (authError) {
        console.error('Firebase update failed:', authError);
      }
    }

    // Update Database
    await prisma.user.update({
      where: { id: patientId },
      data: {
        name,
        mobile_number: mobile,
        email: email || null,
        gender: gender || null,
        age,
      },
    });

    revalidatePath('/admin/dashboard');
  } catch (error: any) {
    throw new Error(error.message || 'Failed to update patient details');
  }
}

export async function searchPatientsAction(query: string) {
  try {
    const admin = await getUser();
    if (!admin || admin.role !== 'ADMIN') return [];

    if (!query || query.trim().length === 0) return [];

    const patients = await prisma.user.findMany({
      where: {
        hospital_id: admin.hospital_id,
        role: 'PATIENT',
        OR: [
          { name: { contains: query } },
          { mobile_number: { contains: query } },
        ]
      },
      take: 20,
    });

    return patients;
  } catch (error) {
    console.error('Failed to search patients:', error);
    return [];
  }
}

