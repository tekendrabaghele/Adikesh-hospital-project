import Link from 'next/link';
import { requireRole } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import prisma from '@/utils/db';
import { PatientAppointments } from './PatientAppointments';

export default async function PatientDashboardPage() {
  const user = await requireRole('PATIENT');

  // ponytail: simplest fetch for dashboard data
  const [appointments, reports] = await Promise.all([
    prisma.appointment.findMany({
      where: {
        patient_id: user.id,
        appointment_date: { gte: new Date() },
        status: { not: 'CANCELLED' },
      },
      include: { doctor: true },
      orderBy: { appointment_date: 'asc' },
      take: 3,
    }),
    prisma.report.findMany({
      where: { patient_id: user.id, report_type: { not: 'NOTE' } },
      orderBy: { created_at: 'desc' },
      take: 3,
    })
  ]);

  return (
    <DashboardShell
      title={`Welcome, ${user.name}`}
      subtitle={`${user.hospital?.name || 'Adikesh Hospital'} - Patient Portal`}
    >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">
                  Upcoming Appointments
                </h3>
                <PatientAppointments initialAppointments={appointments} />
                <Link href="/book" className="block w-full">
                  <Button variant="outline" className="w-full">
                    Book Appointment
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Medical Reports</h3>
                {reports.length === 0 ? (
                  <p className="text-sm text-muted-foreground mb-4">
                    No recent reports available.
                  </p>
                ) : (
                  <ul className="space-y-2 mb-4">
                    {reports.map((rep: any) => (
                      <li
                        key={rep.id}
                        className="text-sm border-b border-border pb-2"
                      >
                        {rep.report_type} -{' '}
                        {new Date(rep.created_at).toLocaleDateString()}
                      </li>
                    ))}
                  </ul>
                )}
                <Link href="/patient/reports" className="block w-full">
                  <Button variant="outline" className="w-full">
                    View All Reports
                  </Button>
                </Link>
                <Link href="/patient/profile" className="block w-full mt-2">
                  <Button variant="secondary" className="w-full">
                    My Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">
              Logout
            </Button>
          </form>
    </DashboardShell>
  );
}
