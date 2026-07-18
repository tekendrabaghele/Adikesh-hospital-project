'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/utils/db';
import { getServerUser } from '@/lib/auth/server-user';

export async function createAnnouncement(formData: FormData) {
  const user = await getServerUser();

  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  if (!title || !content) {
    throw new Error('Title and content are required.');
  }

  await prisma.announcement.create({
    data: {
      hospital_id: user.hospital_id,
      title,
      content,
    },
  });

  revalidatePath('/admin/announcements');
}

export async function deleteAnnouncement(formData: FormData) {
  const user = await getServerUser();

  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const id = formData.get('id') as string;

  if (!id) {
    throw new Error('ID is required');
  }

  // verify ownership
  const announcement = await prisma.announcement.findUnique({ where: { id } });
  if (announcement?.hospital_id !== user.hospital_id) {
    throw new Error('Unauthorized');
  }

  await prisma.announcement.delete({
    where: { id },
  });

  revalidatePath('/admin/announcements');
}
