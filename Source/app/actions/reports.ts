'use server';

import { getUser } from '@/lib/auth/server-user';
import prisma from '@/utils/db';
import { storjClient } from '@/lib/storj';
import { GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export async function getDownloadPresignedUrl(reportId: string) {
  const user = await getUser();
  if (!user) throw new Error('Unauthorized');

  // Verify the report exists and the user has permission to view it
  const report = await prisma.report.findUnique({
    where: { id: reportId },
    select: {
      patient_id: true,
      hospital_id: true,
      file_url: true, // This now stores the objectKey
    },
  });

  if (!report) {
    throw new Error('Report not found');
  }

  // Authorization check
  const isOwner = user.id === report.patient_id;
  const isHospitalStaff =
    user.hospital_id === report.hospital_id &&
    (user.role === 'ADMIN' || user.role === 'DOCTOR' || user.role === 'LAB_TECH');

  if (!isOwner && !isHospitalStaff) {
    throw new Error('Unauthorized to view this report');
  }

  // Generate GET presigned URL
  const command = new GetObjectCommand({
    Bucket: process.env.STORJ_BUCKET_NAME!,
    Key: report.file_url, // The object key
  });

  // URL valid for 1 hour
  const presignedUrl = await getSignedUrl(storjClient, command, { expiresIn: 3600 });

  return presignedUrl;
}
