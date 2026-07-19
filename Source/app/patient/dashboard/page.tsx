import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';
import { ClientForm } from '@/components/ClientForm';
import { cancelAppointment } from './actions';

export default async function PatientDashboardPage() {
  const user = await getUser();

  if (!user || user.role !== 'PATIENT') {
    redirect('/login');
  }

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
    <div className="container mx-auto p-8">
      <Card className="max-w-4xl mx-auto mt-8">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">
            Welcome, {user.name}
          </CardTitle>
          <p className="text-muted-foreground">
            {user.hospital?.name || 'Adikesh Hospital'} - Patient Portal
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">
                  Upcoming Appointments
                </h3>
                {appointments.length === 0 ? (
                  <p className="text-sm text-muted-foreground mb-4">
                    You have no upcoming appointments.
                  </p>
                ) : (
                  <ul className="space-y-3 mb-4">
                    {appointments.map((app: any) => (
                      <li
                        key={app.id}
                        className="text-sm border-b border-border pb-3 flex flex-col gap-2"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            Dr. {app.doctor.name} -{' '}
                            {new Date(app.appointment_date).toLocaleDateString()}{' '}
                            {new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            <span className="block mt-1 text-xs text-muted-foreground font-semibold">
                              Status: {app.status}
                            </span>
                          </div>
                          
                          {(app.status === 'REQUESTED' || app.status === 'CONFIRMED') && (
                            <ClientForm action={cancelAppointment} successMessage="Appointment cancelled">
                              <input type="hidden" name="appointment_id" value={app.id} />
                              <Button variant="destructive" size="sm" type="submit" className="h-8">
                                Cancel
                              </Button>
                            </ClientForm>
                          )}
                        </div>
                        {app.notes && (
                          <div className="mt-1 p-3 bg-secondary/50 rounded-md border border-border">
                            <span className="block text-xs font-semibold text-primary mb-1">Doctor&apos;s Note:</span>
                            <span className="whitespace-pre-wrap">{app.notes}</span>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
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
        </CardContent>
      </Card>
    </div>
  );
}
