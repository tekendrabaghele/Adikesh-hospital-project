'use server';

import prisma from '@/utils/db';
import { requireRole } from '@/lib/auth/server-user';

export async function getDoctorPatients(doctorId: string) {
  const admin = await requireRole('ADMIN');

  // Fetch all appointments for this doctor in this hospital
  const appointments = await prisma.appointment.findMany({
    where: {
      hospital_id: admin.hospital_id,
      doctor_id: doctorId,
    },
    include: {
      patient: {
        select: {
          id: true,
          name: true,
          mobile_number: true,
          email: true,
          created_at: true,
        },
      },
    },
    orderBy: {
      appointment_date: 'desc',
    },
  });

  // Group by Date String (YYYY-MM-DD)
  const grouped: Record<string, any[]> = {};
  for (const appt of appointments) {
    // Format date as strictly YYYY-MM-DD to group them natively
    const dateKey = appt.appointment_date.toISOString().split('T')[0];
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(appt);
  }

  // Convert to array format for easy iteration in UI
  const results = Object.entries(grouped).map(([date, appts]) => ({
    date,
    appointments: appts,
  }));

  // Sort dates descending
  results.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));

  return results;
}

export async function getUnassignedPatients() {
  const admin = await requireRole('ADMIN');

  // Fetch patients who have exactly 0 appointments
  const unassigned = await prisma.user.findMany({
    where: {
      hospital_id: admin.hospital_id,
      role: 'PATIENT',
      patient_appointments: {
        none: {},
      },
    },
    select: {
      id: true,
      name: true,
      mobile_number: true,
      email: true,
      created_at: true,
    },
    orderBy: {
      created_at: 'desc',
    },
    take: 500, // Limit for safety if DB gets massive
  });

  return unassigned;
}
