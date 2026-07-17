'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getServerUser } from '@/lib/auth/server-user';
import { normalizeMobileNumber, normalizeName, parseFutureAppointment } from '@/lib/security.mjs';
import prisma from '@/utils/db';

export async function createWalkIn(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'RECEPTIONIST') redirect('/login');

  const name        = normalizeName(formData.get('name'));
  const mobile      = normalizeMobileNumber(formData.get('mobile'));
  const doctorId    = formData.get('doctor_id');
  const date        = formData.get('date');
  const time        = formData.get('time');

  if (!name || !mobile || typeof doctorId !== 'string' || !doctorId) {
    throw new Error('All fields are required. Mobile must be 10 digits.');
  }

  // ponytail: reuse parseFutureAppointment from security.mjs — same guard as patient booking
  const appointmentDate = parseFutureAppointment(date as string, time as string);
  if (!appointmentDate) {
    throw new Error('Choose a valid future appointment time.');
  }

  // Verify doctor is in this hospital
  const doctor = await prisma.user.findFirst({
    where: { id: doctorId, hospital_id: user.hospital_id, role: 'DOCTOR', status: 'ACTIVE' },
    select: { id: true },
  });
  if (!doctor) throw new Error('Doctor not found.');

  // ponytail: upsert patient by mobile — walk-ins don't need Firebase auth.
  // firebase_uid is nullable in schema. Upgrade: link to Firebase account on first self-login.
  const patient = await prisma.user.upsert({
    where: { hospital_id_mobile_number: { hospital_id: user.hospital_id, mobile_number: mobile } },
    update: {},
    create: {
      hospital_id: user.hospital_id,
      name: name,
      mobile_number: mobile,
      role: 'PATIENT',
    },
  });

  await prisma.appointment.create({
    data: {
      hospital_id: user.hospital_id,
      patient_id: patient.id,
      doctor_id: doctor.id,
      appointment_date: appointmentDate,
      status: 'CONFIRMED', // walk-ins are confirmed on creation
    },
  });

  revalidatePath('/receptionist/dashboard');
}

export async function cancelAppointment(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'RECEPTIONIST') redirect('/login');

  const appointmentId = formData.get('appointment_id');
  if (typeof appointmentId !== 'string') throw new Error('Invalid appointment.');

  // Verify appointment belongs to this hospital
  const appt = await prisma.appointment.findFirst({
    where: { id: appointmentId, hospital_id: user.hospital_id },
    select: { id: true },
  });
  if (!appt) throw new Error('Appointment not found.');

  await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: 'CANCELLED' },
  });

  revalidatePath('/receptionist/dashboard');
}

export async function confirmAppointment(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'RECEPTIONIST') redirect('/login');

  const appointmentId = formData.get('appointment_id');
  if (typeof appointmentId !== 'string') throw new Error('Invalid appointment.');

  const appt = await prisma.appointment.findFirst({
    where: { id: appointmentId, hospital_id: user.hospital_id, status: 'REQUESTED' },
    select: { id: true },
  });
  if (!appt) throw new Error('Appointment not found or already confirmed.');

  await prisma.appointment.update({
    where: { id: appointmentId },
    data: { status: 'CONFIRMED' },
  });

  revalidatePath('/receptionist/dashboard');
}
