'use server';

import prisma from '@/utils/db';
import { requireRole } from '@/lib/auth/server-user';
import { revalidatePath } from 'next/cache';

export async function getDoctors() {
  const admin = await requireRole('ADMIN');
  return prisma.user.findMany({
    where: {
      hospital_id: admin.hospital_id,
      role: 'DOCTOR',
    },
    include: {
      doctor_profile: true,
    },
    orderBy: {
      name: 'asc',
    },
  });
}

export async function deleteDoctor(id: string) {
  try {
    const admin = await requireRole('ADMIN');
    
    const doctor = await prisma.user.findFirst({
      where: { id, hospital_id: admin.hospital_id, role: 'DOCTOR' },
    });

    if (!doctor) {
      return { success: false, error: 'Doctor not found or unauthorized' };
    }

    await prisma.appointment.deleteMany({ where: { doctor_id: id } });
    await prisma.doctorProfile.deleteMany({ where: { user_id: id } });
    await prisma.user.delete({ where: { id } });
    
    revalidatePath('/admin/doctors');
    revalidatePath('/admin/dashboard');
    revalidatePath('/doctors');
    revalidatePath('/');
    revalidatePath('/about');
    return { success: true };
  } catch (error: any) {
    console.error('[deleteDoctor Error]:', error);
    return { success: false, error: error.message || 'An unexpected error occurred while deleting the doctor' };
  }
}

import { formatName, formatSentence, formatBio } from '@/utils/formatters';

import { processProfileData } from '@/utils/ai-formatter';

// Background task to process text and update DB
async function processDoctorProfileInBackground(userId: string, data: any) {
  console.log('--- BACKGROUND AI PROCESSING STARTED FOR:', userId, '---');
  try {
    const aiData = await processProfileData({
      designation: data.designation,
      qualifications: data.qualifications,
      speciality: data.speciality,
      location_branch: data.location_branch,
      languages_spoken: data.languages_spoken,
      about_bio: data.about_bio,
      expertise: data.expertise,
      services_offered: data.services_offered,
      professional_memberships: data.professional_memberships,
      education_fellowships: data.education_fellowships,
      awards_honors: data.awards_honors,
      research_publications: data.research_publications,
    });

    await prisma.doctorProfile.update({
      where: { user_id: userId },
      data: {
        designation: aiData.designation,
        qualifications: aiData.qualifications,
        speciality: aiData.speciality,
        location_branch: aiData.location_branch,
        languages_spoken: aiData.languages_spoken,
        about_bio: aiData.about_bio,
        expertise: aiData.expertise,
        services_offered: aiData.services_offered,
        professional_memberships: aiData.professional_memberships,
        education_fellowships: aiData.education_fellowships,
        awards_honors: aiData.awards_honors,
        research_publications: aiData.research_publications,
      }
    });

    // Safely revalidate paths after background update completes
    const baseUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:3000';
    await fetch(`${baseUrl}/api/revalidate`, { method: 'POST', body: JSON.stringify({ path: '/', type: 'layout' }) }).catch(() => {});
    
  } catch (err) {
    console.error('Background AI processing failed:', err);
  }
}

export async function createDoctor(data: any) {
  const admin = await requireRole('ADMIN');
  
  if (!data.name || !data.mobile_number) throw new Error('Name and Mobile Number are required');

  const formattedName = formatName(data.name);

  // Instantly save with basic local formatting so user feels zero lag
  const newUser = await prisma.user.create({
    data: {
      hospital_id: admin.hospital_id,
      name: formattedName,
      mobile_number: data.mobile_number.trim(),
      email: data.email?.trim() || null,
      role: 'DOCTOR',
      status: 'ACTIVE',
      doctor_profile: {
        create: {
          designation: formatSentence(data.designation),
          qualifications: formatSentence(data.qualifications),
          experience_years: data.experience_years?.trim(),
          speciality: formatSentence(data.speciality),
          location_branch: formatSentence(data.location_branch),
          languages_spoken: formatSentence(data.languages_spoken),
          about_bio: formatBio(data.about_bio),
          expertise: formatBio(data.expertise),
          services_offered: formatBio(data.services_offered),
          professional_memberships: formatBio(data.professional_memberships),
          education_fellowships: formatBio(data.education_fellowships),
          awards_honors: formatBio(data.awards_honors),
          research_publications: formatBio(data.research_publications),
          image_url: data.image_url,
          is_leadership: data.is_leadership || false,
        }
      }
    }
  });

  // Fire and forget background AI processing
  Promise.resolve().then(() => processDoctorProfileInBackground(newUser.id, data));

  revalidatePath('/admin/doctors');
  revalidatePath('/admin/dashboard');
  revalidatePath('/doctors');
  revalidatePath('/');
  revalidatePath('/about');
  return newUser;
}

export async function updateDoctor(id: string, data: any) {
  const admin = await requireRole('ADMIN');
  
  const doctor = await prisma.user.findFirst({
    where: { id, hospital_id: admin.hospital_id, role: 'DOCTOR' },
  });

  if (!doctor) throw new Error('Doctor not found or unauthorized');

  const formattedName = formatName(data.name);

  await prisma.user.update({
    where: { id },
    data: {
      name: formattedName,
      mobile_number: data.mobile_number?.trim(),
      email: data.email?.trim() || null,
      doctor_profile: {
        upsert: {
          create: {
            designation: formatSentence(data.designation),
            qualifications: formatSentence(data.qualifications),
            experience_years: data.experience_years?.trim(),
            speciality: formatSentence(data.speciality),
            location_branch: formatSentence(data.location_branch),
            languages_spoken: formatSentence(data.languages_spoken),
            about_bio: formatBio(data.about_bio),
            expertise: formatBio(data.expertise),
            services_offered: formatBio(data.services_offered),
            professional_memberships: formatBio(data.professional_memberships),
            education_fellowships: formatBio(data.education_fellowships),
            awards_honors: formatBio(data.awards_honors),
            research_publications: formatBio(data.research_publications),
            image_url: data.image_url,
            is_leadership: data.is_leadership || false,
          },
          update: {
            designation: formatSentence(data.designation),
            qualifications: formatSentence(data.qualifications),
            experience_years: data.experience_years?.trim(),
            speciality: formatSentence(data.speciality),
            location_branch: formatSentence(data.location_branch),
            languages_spoken: formatSentence(data.languages_spoken),
            about_bio: formatBio(data.about_bio),
            expertise: formatBio(data.expertise),
            services_offered: formatBio(data.services_offered),
            professional_memberships: formatBio(data.professional_memberships),
            education_fellowships: formatBio(data.education_fellowships),
            awards_honors: formatBio(data.awards_honors),
            research_publications: formatBio(data.research_publications),
            image_url: data.image_url,
            is_leadership: data.is_leadership || false,
          }
        }
      }
    }
  });

  // Fire and forget background AI processing
  Promise.resolve().then(() => processDoctorProfileInBackground(id, data));

  revalidatePath('/admin/doctors');
  revalidatePath(`/admin/doctors/${id}/edit`);
  revalidatePath('/doctors');
  revalidatePath('/');
  revalidatePath('/about');
}
