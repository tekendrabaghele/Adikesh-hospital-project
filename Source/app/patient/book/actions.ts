'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { Prisma } from '@prisma/client';
import { getServerUser } from '@/lib/auth/server-user';
import { parseFutureAppointment } from '@/lib/security.mjs';
import prisma from '@/utils/db';

export async function bookAppointment(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'PATIENT') {
    redirect('/login');
  }

  const doctorId = formData.get('doctor_id');
  const dateValue = formData.get('date');
  const timeValue = formData.get('time');

  if (
    typeof doctorId !== 'string' ||
    typeof dateValue !== 'string' ||
    typeof timeValue !== 'string'
  ) {
    throw new Error('Please complete all appointment fields.');
  }

  const appointmentDate = parseFutureAppointment(dateValue, timeValue);
  if (!appointmentDate) {
    throw new Error('Choose a valid future appointment time.');
  }

  const doctor = await prisma.user.findFirst({
    where: {
      id: doctorId,
      hospital_id: user.hospital_id,
      role: 'DOCTOR',
      status: 'ACTIVE',
    },
    select: { id: true },
  });

  if (!doctor) {
    throw new Error('The selected doctor is unavailable.');
  }

  try {
    await prisma.appointment.create({
      data: {
        hospital_id: user.hospital_id,
        patient_id: user.id,
        doctor_id: doctor.id,
        appointment_date: appointmentDate,
        status: 'REQUESTED',
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    ) {
      throw new Error('That appointment time is no longer available.');
    }
    throw error;
  }

  revalidatePath('/patient/dashboard');
  redirect('/patient/dashboard');
}
