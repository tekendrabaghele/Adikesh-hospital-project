import { DashboardShell } from '@/components/layout/DashboardShell';
import { DoctorForm } from '../../DoctorForm';
import prisma from '@/utils/db';
import { notFound } from 'next/navigation';

export default async function EditDoctorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const [doctor, departments] = await Promise.all([
    prisma.user.findUnique({
      where: { id },
      include: { doctor_profile: true }
    }),
    prisma.department.findMany({
      orderBy: { name: 'asc' },
      select: { id: true, name: true }
    })
  ]);

  if (!doctor || doctor.role !== 'DOCTOR') {
    notFound();
  }

  return (
    <DashboardShell
      title={`Edit Dr. ${doctor.name}`}
      subtitle="Update the doctor's comprehensive profile data."
    >
      <div className="mt-6">
        <DoctorForm key={doctor.id} initialData={doctor} departments={departments} />
      </div>
    </DashboardShell>
  );
}
