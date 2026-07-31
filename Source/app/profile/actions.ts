'use server';

import { getUser } from '@/lib/auth/server-user';
import prisma from '@/utils/db';
import { revalidatePath } from 'next/cache';

export async function updateProfile(formData: FormData) {
  const user = await getUser();
  if (!user) {
    return { error: 'Not authenticated' };
  }

  const name = formData.get('name') as string;
  const mobile = formData.get('mobile') as string;
  const email = formData.get('email') as string | null;
  const gender = formData.get('gender') as string;
  const ageStr = formData.get('age') as string;

  if (!name || !mobile || !gender || !ageStr) {
    return { error: 'Please fill out all fields.' };
  }

  if (!/^\d{10}$/.test(mobile)) {
    return { error: 'Mobile number must be exactly 10 digits.' };
  }

  const age = parseInt(ageStr, 10);
  if (isNaN(age) || age < 0 || age > 150) {
    return { error: 'Please enter a valid age.' };
  }

  try {
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name,
        mobile_number: mobile,
        email: email || null,
        gender,
        age,
      },
    });
    
    revalidatePath('/', 'layout');
    return { success: true };
  } catch (err: any) {
    console.error('Profile update error:', err);
    // Handle unique constraint if mobile number is already used in this hospital
    if (err.code === 'P2002') {
       return { error: 'This mobile number is already registered at this hospital.' };
    }
    return { error: 'Failed to update profile.' };
  }
}
