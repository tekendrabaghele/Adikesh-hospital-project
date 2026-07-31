import { requireRole } from '@/lib/auth/server-user';
import { DashboardShell } from '@/components/layout/DashboardShell';
import prisma from '@/utils/db';
import { DoctorPatientList } from './DoctorPatientList';

export default async function AdminPatientsPage() {
  const admin = await requireRole('ADMIN');

  // Fetch all doctors in this hospital along with a count of their total appointments
  const doctors = await prisma.user.findMany({
    where: {
      hospital_id: admin.hospital_id,
      role: 'DOCTOR',
    },
    select: {
      id: true,
      name: true,
      email: true,
      _count: {
        select: { doctor_appointments: true },
      },
    },
    orderBy: {
      name: 'asc',
    },
  });

  return (
    <DashboardShell
      title="Patient Drilldown"
      subtitle="View all historical patients organized by their assigned doctors and appointment dates."
    >
      <div className="max-w-5xl mx-auto mt-6">
        <DoctorPatientList initialDoctors={doctors.map(d => ({ ...d, name: d.name || 'Unnamed Doctor', email: d.email || '' }))} />
      </div>
    </DashboardShell>
  );
}
