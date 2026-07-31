import { NextResponse } from 'next/server';
import prisma from '@/utils/db';
import { unstable_cache } from 'next/cache';
import Fuse from 'fuse.js';

// Cache the entire catalog so search is blazing fast and doesn't hit the DB on every keystroke
const getSearchCatalog = unstable_cache(
  async () => {
    const [doctors, departments, services] = await Promise.all([
      prisma.user.findMany({
        where: { role: 'DOCTOR', status: 'ACTIVE' },
        select: { 
          id: true, 
          name: true,
          doctor_profile: {
            select: { speciality: true, expertise: true, designation: true, image_url: true }
          }
        }
      }),
      prisma.department.findMany({
        select: { id: true, name: true, description: true }
      }),
      prisma.service.findMany({
        select: { id: true, name: true, description: true, price: true }
      })
    ]);
    return { doctors, departments, services };
  },
  ['global-search-catalog'],
  { revalidate: 3600 }
);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');

    if (!q || q.length < 1) {
      return NextResponse.json({ doctors: [], departments: [], services: [] });
    }

    const { doctors, departments, services } = await getSearchCatalog();

    // Configure fuzzy search options
    const options = {
      keys: ['name', 'description'],
      threshold: 0.4, // Allows for typos like "xray" matching "x-ray"
      ignoreLocation: true,
      minMatchCharLength: 1
    };

    // Perform fuzzy search
    const fuseDoctors = new Fuse(doctors, { 
      ...options, 
      keys: ['name', 'doctor_profile.speciality', 'doctor_profile.expertise'] 
    });
    const fuseDepartments = new Fuse(departments, options);
    const fuseServices = new Fuse(services, options);

    return NextResponse.json({
      doctors: fuseDoctors.search(q).map(res => res.item).slice(0, 5),
      departments: fuseDepartments.search(q).map(res => res.item).slice(0, 5),
      services: fuseServices.search(q).map(res => res.item).slice(0, 5)
    });

  } catch (error) {
    console.error('Search API error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
