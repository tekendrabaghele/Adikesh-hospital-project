'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/utils/db';
import { getServerUser } from '@/lib/auth/server-user';

export async function cancelAppointment(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'PATIENT') {
    throw new Error('Unauthorized');
  }

  const appointmentId = formData.get('appointment_id');
  if (typeof appointmentId !== 'string') {
    throw new Error('Invalid appointment ID');
  }

  // Ensure the appointment belongs to this patient and is cancellable
  const appointment = await prisma.appointment.findFirst({
    where: { 
      id: appointmentId, 
      patient_id: user.id,
      status: { in: ['REQUESTED', 'CONFIRMED'] }
    },
  });

  if (!appointment) {
    throw new Error('Appointment not found or cannot be cancelled');
  }

  await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: 'CANCELLED' },
  });

  revalidatePath('/patient/dashboard');
}
