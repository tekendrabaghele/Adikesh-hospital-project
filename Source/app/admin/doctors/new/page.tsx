import { DashboardShell } from '@/components/layout/DashboardShell';
import { DoctorForm } from '../DoctorForm';
import prisma from '@/utils/db';

export default async function NewDoctorPage() {
  const departments = await prisma.department.findMany({
    orderBy: { name: 'asc' },
    select: { id: true, name: true }
  });

  return (
    <DashboardShell
      title="Create Doctor Profile"
      subtitle="Fill in the extensive details to create a new doctor in the system."
    >
      <div className="mt-6">
        <DoctorForm key="new-doctor" departments={departments} />
      </div>
    </DashboardShell>
  );
}
