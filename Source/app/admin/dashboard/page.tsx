import { redirect } from 'next/navigation';
import { getUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';
import { CreateStaffForm } from './CreateStaffForm';
import { ClientForm } from '@/components/ClientForm';
import { removeStaff } from './actions.server';
import { EditStaffDialog } from './EditStaffDialog';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const user = await getUser();

  if (!user || user.role !== 'ADMIN') {
    redirect('/login');
  }

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  const [patientCount, doctorCount, appointmentCount, staff, patients] = await Promise.all([
    prisma.user.count({
      where: { hospital_id: user.hospital_id, role: 'PATIENT' },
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
    }),
    prisma.user.findMany({
      where: {
        hospital_id: user.hospital_id,
        role: 'PATIENT',
      },
      orderBy: { created_at: 'desc' },
      take: 50, // Limit to 50 most recent patients to avoid UI clutter
    })
  ]);

  return (
    <div className="container mx-auto p-8 space-y-8">
      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">
            System Administration
          </CardTitle>
          <p className="text-muted-foreground">Welcome, {user.name}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg">Total Patients</h3>
                <p className="text-3xl font-bold text-primary mt-2">
                  {patientCount}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg">Total Doctors</h3>
                <p className="text-3xl font-bold text-primary mt-2">
                  {doctorCount}
                </p>
              </CardContent>
            </Card>
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg">Today&apos;s Appointments</h3>
                {/* ponytail: revenue requires billing module (Phase 2), using real appointment count instead */}
                <p className="text-3xl font-bold text-primary mt-2">{appointmentCount}</p>
              </CardContent>
            </Card>
          </div>

          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">
              Logout
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="">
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

        <Card className="">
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

      <div className="max-w-4xl mx-auto mt-8">
        <Card className="">
          <CardHeader>
            <CardTitle>Recent Patients</CardTitle>
          </CardHeader>
          <CardContent>
            {patients.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                No patients found.
              </p>
            ) : (
              <ul className="space-y-4">
                {patients.map((p: any) => (
                  <li
                    key={p.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.email}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">
                        {p.mobile_number}
                      </span>
                      <ClientForm action={removeStaff} successMessage="Patient removed successfully!" className="flex items-center">
                        <input type="hidden" name="staff_id" value={p.id} />
                        <button type="submit" className="text-xs text-destructive hover:underline px-2 group-disabled:opacity-50">Remove</button>
                      </ClientForm>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
