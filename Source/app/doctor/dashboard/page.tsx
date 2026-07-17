import { redirect } from 'next/navigation';
import { getServerUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';

export default async function DoctorDashboardPage() {
  const user = await getServerUser();

  if (!user || user.role !== 'DOCTOR') {
    redirect('/login');
  }

  // ponytail: minimum logic for "today". Uses DB timezone.
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);

  const appointments = await prisma.appointment.findMany({
    where: {
      doctor_id: user.id,
      appointment_date: { gte: startOfDay, lte: endOfDay },
    },
    include: { patient: true },
    orderBy: { appointment_date: 'asc' },
  });

  return (
    <div className="container mx-auto p-8">
      <Card className="max-w-4xl mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">
            Dr. {user.name}
          </CardTitle>
          <p className="text-muted-foreground">
            Doctor Portal - {user.hospital?.name || 'Adikesh Hospital'}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-2">
                Today&apos;s Patients
              </h3>
              {appointments.length === 0 ? (
                <p className="text-sm text-muted-foreground mb-4">
                  You have no patients scheduled today.
                </p>
              ) : (
                <ul className="space-y-2 mb-4">
                  {appointments.map((app: any) => (
                    <li
                      key={app.id}
                      className="text-sm border-b border-border pb-2 flex justify-between"
                    >
                      <span>
                        {app.patient.name} -{' '}
                        {new Date(app.appointment_date).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      <span className="text-primary text-xs border border-primary px-2 rounded-full flex items-center">
                        {app.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <Button variant="outline">View Full Schedule</Button>
            </CardContent>
          </Card>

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
