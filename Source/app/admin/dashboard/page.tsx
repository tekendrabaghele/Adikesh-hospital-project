import { requireRole } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import prisma from '@/utils/db';
import { CreateStaffForm } from './CreateStaffForm';
import { ClientForm } from '@/components/ClientForm';
import { removeStaff } from './actions.server';
import { EditStaffDialog } from './EditStaffDialog';
import Link from 'next/link';
import { DateRangeFilter } from '@/components/DateRangeFilter';
import { AdminPatientList } from './AdminPatientList';

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const user = await requireRole('ADMIN');
  const { from, to } = await searchParams;

  let startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  let endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  if (from) {
    const fromDate = new Date(from);
    if (!isNaN(fromDate.getTime())) {
      startOfDay = fromDate;
      startOfDay.setHours(0, 0, 0, 0);
    }
  }

  if (to) {
    const toDate = new Date(to);
    if (!isNaN(toDate.getTime())) {
      endOfDay = toDate;
      endOfDay.setHours(23, 59, 59, 999);
    }
  }

  const [patientCount, doctorCount, appointmentCount, staff] = await Promise.all([
    prisma.user.count({
      where: { 
        hospital_id: user.hospital_id, 
        role: 'PATIENT',
        created_at: { gte: startOfDay, lte: endOfDay }
      },
    }),
    prisma.user.count({
      where: { hospital_id: user.hospital_id, role: 'DOCTOR' },
    }),
    prisma.appointment.count({
      where: {
        hospital_id: user.hospital_id,
        appointment_date: { gte: startOfDay, lte: endOfDay },
      },
    }),
    prisma.user.findMany({
      where: {
        hospital_id: user.hospital_id,
        role: { in: ['DOCTOR', 'RECEPTIONIST', 'LAB_TECH'] },
      },
      orderBy: { created_at: 'desc' },
    })
  ]);

  let dateFilteredPatients: any[] = [];
  if (from || to) {
    dateFilteredPatients = await prisma.user.findMany({
      where: {
        hospital_id: user.hospital_id,
        role: 'PATIENT',
        created_at: { gte: startOfDay, lte: endOfDay }
      },
      orderBy: { created_at: 'desc' },
      take: 100,
    });
  }

  return (
    <DashboardShell
      title="System Administration"
      subtitle={`Welcome, ${user.name}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/admin/patients" className="block transform transition-transform hover:scale-105">
          <Card className="bg-primary/5 border-primary/20 h-full cursor-pointer hover:bg-primary/10 transition-colors shadow-sm hover:shadow-md">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg">
                {(from || to) ? "New Patients (Filtered)" : "Today's New Patients"}
              </h3>
              <p className="text-3xl font-bold text-primary mt-2">
                {patientCount}
              </p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center">
                Click to view detailed drilldown <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </p>
            </CardContent>
          </Card>
        </Link>
        <Link href="/admin/doctors" className="block transform transition-transform hover:scale-105">
          <Card className="bg-primary/5 border-primary/20 h-full cursor-pointer hover:bg-primary/10 transition-colors shadow-sm hover:shadow-md">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg">Total Doctors</h3>
              <p className="text-3xl font-bold text-primary mt-2">
                {doctorCount}
              </p>
              <p className="text-xs text-muted-foreground mt-2 flex items-center">
                Manage doctor profiles <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </p>
            </CardContent>
          </Card>
        </Link>
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg">Appointments (Filtered)</h3>
            <p className="text-3xl font-bold text-primary mt-2">{appointmentCount}</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Staff Members</CardTitle>
          </CardHeader>
          <CardContent>
            {staff.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                No staff members found.
              </p>
            ) : (
              <ul className="space-y-4">
                {staff.map((s: any) => (
                  <li
                    key={s.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.email}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">
                        {s.role}
                      </span>
                      <div className="flex items-center gap-1">
                        <EditStaffDialog staff={s} />
                        <span className="text-muted-foreground/30">|</span>
                        <ClientForm action={removeStaff} successMessage="Staff removed successfully!" className="flex items-center">
                          <input type="hidden" name="staff_id" value={s.id} />
                          <button type="submit" className="text-xs text-destructive hover:underline px-2 group-disabled:opacity-50">Remove</button>
                        </ClientForm>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Create Staff</CardTitle>
          </CardHeader>
          <CardContent>
            <CreateStaffForm />
          </CardContent>
        </Card>
      </div>

      {/* Clinical Data Link */}
      <div className="max-w-4xl mx-auto mt-8 text-center flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/admin/data" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-8 w-full sm:w-auto">
          Manage Clinical Data
        </Link>
        <Link href="/admin/announcements" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-10 px-8 w-full sm:w-auto">
          Manage Announcements
        </Link>
      </div>

      <div className="max-w-6xl mx-auto mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Patients Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <AdminPatientList patients={dateFilteredPatients} />
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
