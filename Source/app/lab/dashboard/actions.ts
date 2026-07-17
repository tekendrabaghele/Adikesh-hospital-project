'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getServerUser } from '@/lib/auth/server-user';
import prisma from '@/utils/db';

export async function uploadReport(formData: FormData) {
  const user = await getServerUser();
  if (!user || user.role !== 'LAB_TECH') redirect('/login');

  const patientMobile = formData.get('patient_mobile');
  const reportType = formData.get('report_type');
  const fileUrl = formData.get('file_url');

  if (
    typeof patientMobile !== 'string' ||
    typeof reportType !== 'string' ||
    typeof fileUrl !== 'string' ||
    !patientMobile.trim() ||
    !reportType.trim() ||
    !fileUrl.trim()
  ) {
    throw new Error('All fields are required.');
  }

  // ponytail: look up patient by mobile within same hospital. No ID needed from the form.
  const patient = await prisma.user.findFirst({
    where: {
      mobile_number: patientMobile.trim(),
      hospital_id: user.hospital_id,
      role: 'PATIENT',
    },
    select: { id: true },
  });

  if (!patient) {
    throw new Error('No patient found with that mobile number in this hospital.');
  }

  await prisma.report.create({
    data: {
      hospital_id: user.hospital_id,
      patient_id: patient.id,
      uploaded_by: user.id,
      report_type: reportType.trim(),
      // ponytail: file_url is a manual URL for now. Upgrade to signed S3 upload when IR-2 is addressed.
      file_url: fileUrl.trim(),
    },
  });

  revalidatePath('/lab/dashboard');
}
