'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/utils/db';
import { getServerUser } from '@/lib/auth/server-user';

export async function updateProfile(formData: FormData) {
  const user = await getServerUser();

  if (!user || user.role !== 'PATIENT') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as String;
  const mobile_number = formData.get('mobile_number') as String;

  if (!name || !mobile_number) {
    throw new Error('Name and mobile number are required.');
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: name.toString(),
      mobile_number: mobile_number.toString(),
    },
  });

  revalidatePath('/patient/profile');
  revalidatePath('/patient/dashboard');
}
