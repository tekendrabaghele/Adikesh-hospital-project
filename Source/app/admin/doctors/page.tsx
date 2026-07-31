import { DashboardShell } from '@/components/layout/DashboardShell';
import { getDoctors } from './actions.server';
import { DoctorListClient } from './DoctorListClient';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';

export default async function AdminDoctorsPage() {
  const doctors = await getDoctors();

  return (
    <DashboardShell
      title="Doctor Management"
      subtitle="Manage doctor profiles and their rich portfolio data"
    >
      <div className="flex justify-end mb-6">
        <Link href="/admin/doctors/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" /> Add New Doctor
          </Button>
        </Link>
      </div>
      <div className="mt-6">
        <DoctorListClient doctors={doctors} />
      </div>
    </DashboardShell>
  );
}
