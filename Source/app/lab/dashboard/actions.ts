'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getUser } from '@/lib/auth/server-user';
import prisma from '@/utils/db';
import { storjClient } from '@/lib/storj';
import { PutObjectCommand } from '@aws-sdk/client-s3';

export async function uploadReport(formData: FormData) {
  const user = await getUser();
  if (!user || user.role !== 'LAB_TECH') redirect('/staff/login');

  const patientId = formData.get('patient_id');
  const patientMobile = formData.get('patient_mobile');
  const reportType = formData.get('report_type');
  const file = formData.get('file') as File;

  if (
    typeof reportType !== 'string' ||
    !reportType.trim() ||
    !file ||
    file.size === 0 ||
    (!patientId && !patientMobile)
  ) {
    throw new Error('Patient selection, report type, and file are required.');
  }

  let patient = null;
  if (typeof patientId === 'string' && patientId.trim()) {
    patient = await prisma.user.findFirst({
      where: {
        id: patientId.trim(),
        hospital_id: user.hospital_id,
        role: 'PATIENT',
      },
      select: { id: true },
    });
  } else if (typeof patientMobile === 'string' && patientMobile.trim()) {
    patient = await prisma.user.findFirst({
      where: {
        mobile_number: patientMobile.trim(),
        hospital_id: user.hospital_id,
        role: 'PATIENT',
      },
      select: { id: true },
    });
  }

  if (!patient) {
    throw new Error('Selected patient not found in this hospital.');
  }

  // Upload to Storj
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  
  const timestamp = Date.now();
  const safeFilename = file.name.replace(/\s+/g, '_');
  const objectKey = `reports/${user.hospital_id}/${timestamp}_${safeFilename}`;

  const command = new PutObjectCommand({
    Bucket: process.env.STORJ_BUCKET_NAME!,
    Key: objectKey,
    ContentType: file.type,
    Body: buffer,
  });

  await storjClient.send(command);

  // Save to DB
  await prisma.report.create({
    data: {
      hospital_id: user.hospital_id,
      patient_id: patient.id,
      uploaded_by: user.id,
      report_type: reportType.trim(),
      file_url: objectKey,
    },
  });

  revalidatePath('/lab/dashboard');
}

export async function createLabTestProfile(formData: FormData) {
  const user = await getUser();
  if (!user || (user.role !== 'LAB_TECH' && user.role !== 'ADMIN')) redirect('/staff/login');

  const name = formData.get('name') as string;
  const code = formData.get('code') as string | null;
  const category = formData.get('category') as string;
  const essential_features = formData.get('essential_features') as string | null;
  const priceStr = formData.get('price') as string | null;
  const turnaround_time = formData.get('turnaround_time') as string | null;

  if (!name?.trim() || !category?.trim()) {
    throw new Error('Test Name and Category are required.');
  }

  const price = priceStr && !isNaN(parseFloat(priceStr)) ? parseFloat(priceStr) : null;

  await prisma.labTestProfile.create({
    data: {
      hospital_id: user.hospital_id,
      name: name.trim(),
      code: code ? code.trim() : null,
      category: category.trim(),
      essential_features: essential_features ? essential_features.trim() : null,
      price,
      turnaround_time: turnaround_time ? turnaround_time.trim() : null,
      is_active: true,
    },
  });

  revalidatePath('/lab/dashboard');
}

export async function updateLabTestProfile(id: string, formData: FormData) {
  const user = await getUser();
  if (!user || (user.role !== 'LAB_TECH' && user.role !== 'ADMIN')) redirect('/staff/login');

  const name = formData.get('name') as string;
  const code = formData.get('code') as string | null;
  const category = formData.get('category') as string;
  const essential_features = formData.get('essential_features') as string | null;
  const priceStr = formData.get('price') as string | null;
  const turnaround_time = formData.get('turnaround_time') as string | null;

  if (!name?.trim() || !category?.trim()) {
    throw new Error('Test Name and Category are required.');
  }

  const price = priceStr && !isNaN(parseFloat(priceStr)) ? parseFloat(priceStr) : null;

  await prisma.labTestProfile.updateMany({
    where: { id, hospital_id: user.hospital_id },
    data: {
      name: name.trim(),
      code: code ? code.trim() : null,
      category: category.trim(),
      essential_features: essential_features ? essential_features.trim() : null,
      price,
      turnaround_time: turnaround_time ? turnaround_time.trim() : null,
    },
  });

  revalidatePath('/lab/dashboard');
}

export async function toggleLabTestProfileStatus(id: string, currentStatus: boolean) {
  const user = await getUser();
  if (!user || (user.role !== 'LAB_TECH' && user.role !== 'ADMIN')) redirect('/staff/login');

  await prisma.labTestProfile.updateMany({
    where: { id, hospital_id: user.hospital_id },
    data: { is_active: !currentStatus },
  });

  revalidatePath('/lab/dashboard');
}

export async function deleteLabTestProfile(id: string) {
  const user = await getUser();
  if (!user || (user.role !== 'LAB_TECH' && user.role !== 'ADMIN')) redirect('/staff/login');

  await prisma.labTestProfile.deleteMany({
    where: { id, hospital_id: user.hospital_id },
  });

  revalidatePath('/lab/dashboard');
}
