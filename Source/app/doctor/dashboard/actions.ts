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

  const patientId = formData.get('patient_id');
  const note = formData.get('note');

  if (typeof patientId !== 'string' || typeof note !== 'string' || !note.trim()) {
    throw new Error('Patient and note content are required.');
  }

  // Verify patient belongs to same hospital
  const patient = await prisma.user.findFirst({
    where: { id: patientId, hospital_id: user.hospital_id, role: 'PATIENT' },
    select: { id: true },
  });
  if (!patient) throw new Error('Patient not found.');

  // ponytail: reuse Report model with report_type='NOTE', file_url holds the note text.
  // No schema change needed. Upgrade path: add a dedicated Note model when notes need attachments.
  await prisma.report.create({
    data: {
      hospital_id: user.hospital_id,
      patient_id: patientId,
      uploaded_by: user.id,
      report_type: 'NOTE',
      file_url: note.trim(),
    },
  });

  revalidatePath('/doctor/dashboard');
}
