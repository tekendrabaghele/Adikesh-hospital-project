'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/utils/db';
import { getUser } from '@/lib/auth/server-user';

export async function updateProfile(formData: FormData) {
  const user = await getUser();

  if (!user || user.role !== 'PATIENT') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as string;
  const mobile_number = formData.get('mobile_number') as string;
  const gender = formData.get('gender') as string | null;
  const ageStr = formData.get('age') as string | null;

  if (!name || !mobile_number) {
    throw new Error('Name and mobile number are required.');
  }

  let age: number | null = null;
  if (ageStr && !isNaN(parseInt(ageStr, 10))) {
    age = parseInt(ageStr, 10);
  }

  await prisma.user.update({
    where: { id: user.id },
    data: {
      name: name,
      mobile_number: mobile_number,
      gender: gender || null,
      age: age,
    },
  });

  revalidatePath('/patient/profile');
  revalidatePath('/patient/dashboard');
}
