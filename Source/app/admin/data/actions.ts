'use server';

import { revalidatePath } from 'next/cache';
import prisma from '@/utils/db';
import { getUser } from '@/lib/auth/server-user';
import { formatName, formatSentence } from '@/utils/formatters';

export async function createDepartment(formData: FormData) {
  const user = await getUser();
  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as string;
  const description = formData.get('description') as string;

  if (!name) {
    throw new Error('Name is required');
  }

  try {
    await prisma.department.create({
      data: {
        hospital_id: user.hospital_id,
        name: formatName(name),
        description: formatSentence(description) || null,
      },
    });

    revalidatePath('/admin/data');
    revalidatePath('/departments');
    revalidatePath('/', 'layout');
  } catch (error: any) {
    console.error('Error creating department:', error);
    throw new Error(error.message || 'Failed to create department');
  }
}

export async function deleteDepartment(formData: FormData) {
  const user = await getUser();
  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const id = formData.get('id') as string;

  if (!id) {
    throw new Error('Department ID is required');
  }

  try {
    await prisma.department.delete({
      where: {
        id,
        hospital_id: user.hospital_id,
      },
    });

    revalidatePath('/admin/data');
    revalidatePath('/departments');
    revalidatePath('/', 'layout');
  } catch (error: any) {
    console.error('Error deleting department:', error);
    throw new Error(error.message || 'Failed to delete department');
  }
}

export async function createService(formData: FormData) {
  const user = await getUser();
  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const priceString = formData.get('price') as string;

  if (!name || !priceString) {
    throw new Error('Name and Price are required');
  }

  const price = parseFloat(priceString);
  if (isNaN(price)) {
    throw new Error('Invalid price');
  }

  try {
    await prisma.service.create({
      data: {
        hospital_id: user.hospital_id,
        name: formatName(name),
        description: formatSentence(description) || null,
        price,
      },
    });

    revalidatePath('/admin/data');
    revalidatePath('/services');
  } catch (error: any) {
    console.error('Error creating service:', error);
    throw new Error(error.message || 'Failed to create service');
  }
}

export async function deleteService(formData: FormData) {
  const user = await getUser();
  if (!user || user.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const id = formData.get('id') as string;

  if (!id) {
    throw new Error('Service ID is required');
  }

  try {
    await prisma.service.delete({
      where: {
        id,
        hospital_id: user.hospital_id,
      },
    });

    revalidatePath('/admin/data');
    revalidatePath('/services');
  } catch (error: any) {
    console.error('Error deleting service:', error);
    throw new Error(error.message || 'Failed to delete service');
  }
}
