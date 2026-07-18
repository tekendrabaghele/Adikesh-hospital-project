'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getServerUser } from '@/lib/auth/server-user';
import prisma from '@/utils/db';

export async function updateAppointmentStatus(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'DOCTOR') redirect('/login');

  const appointmentId = formData.get('appointment_id');
  const status = formData.get('status');

  if (
    typeof appointmentId !== 'string' ||
    !['CONFIRMED', 'COMPLETED', 'CANCELLED'].includes(status as string)
  ) {
    throw new Error('Invalid appointment or status.');
  }

  // Verify this appointment belongs to the logged-in doctor
  const appt = await prisma.appointment.findFirst({
    where: { id: appointmentId, doctor_id: user.id },
    select: { id: true },
  });
  if (!appt) throw new Error('Appointment not found.');

  await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: status as string },
  });

  revalidatePath('/doctor/dashboard');
}

export async function addPatientNote(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'DOCTOR') redirect('/login');

  const appointmentId = formData.get('appointment_id');
  const note = formData.get('note');

  if (typeof appointmentId !== 'string' || typeof note !== 'string' || !note.trim()) {
    throw new Error('Appointment ID and note content are required.');
  }

  // Verify this appointment belongs to the logged-in doctor
  const appt = await prisma.appointment.findFirst({
    where: { id: appointmentId, doctor_id: user.id },
    select: { id: true },
  });
  if (!appt) throw new Error('Appointment not found.');

  await prisma.appointment.update({
    where: { id: appointmentId },
    data: { notes: note.trim() },
  });

  revalidatePath('/doctor/dashboard');
}
