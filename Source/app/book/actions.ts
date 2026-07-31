'use server';

import { redirect } from 'next/navigation';
import { Prisma } from '@prisma/client';
import { parseFutureAppointment, normalizeEmail, normalizeName, normalizeMobileNumber } from '@/lib/security.mjs';
import prisma from '@/utils/db';
import { takeRateLimit } from '@/lib/security.mjs';

import { getUser } from '@/lib/auth/server-user';

export async function bookAppointment(formData: FormData) {
  const user = await getUser();
  if (!user) {
    throw new Error('Authentication required to book an appointment.');
  }
  
  const rl = takeRateLimit('book_appointment', { limit: 5, windowMs: 60000 });
  if (!rl.allowed) {
    throw new Error(`Too many requests. Try again later.`);
  }

  const hospital = await prisma.hospital.findFirst();
  if (!hospital) {
    throw new Error("System is not configured");
  }

  const nameRaw = formData.get('name');
  const emailRaw = formData.get('email');
  const mobileRaw = formData.get('mobile');
  const doctorId = formData.get('doctor_id');
  const dateValue = formData.get('date');
  const timeValue = formData.get('time');

  const name = normalizeName(nameRaw);
  const email = normalizeEmail(emailRaw);
  const mobile = normalizeMobileNumber(mobileRaw);

  if (
    typeof doctorId !== 'string' ||
    typeof dateValue !== 'string' ||
    typeof timeValue !== 'string' ||
    !name || !mobile
  ) {
    throw new Error('Please complete all valid appointment fields.');
  }

  const appointmentDate = parseFutureAppointment(dateValue, timeValue);
  if (!appointmentDate) {
    throw new Error('Choose a valid future appointment time.');
  }

  const minutes = appointmentDate.getMinutes();
  if (minutes !== 0 && minutes !== 30) {
    throw new Error('Appointments must be booked in 30-minute slots.');
  }

  const doctor = await prisma.user.findFirst({
    where: {
      id: doctorId,
      hospital_id: hospital.id,
      role: 'DOCTOR',
      status: 'ACTIVE',
    },
    select: { id: true },
  });

  if (!doctor) {
    throw new Error('The selected doctor is unavailable.');
  }

  try {
    // Update patient's name and mobile if they changed it
    const patient = await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        mobile_number: mobile,
      },
    });

    await prisma.appointment.create({
      data: {
        hospital_id: hospital.id,
        patient_id: patient.id,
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

  redirect('/book?success=1');
}
