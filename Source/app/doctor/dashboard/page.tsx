import { redirect } from 'next/navigation';
import { getServerUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';
import { updateAppointmentStatus, addPatientNote } from './actions';
import { ClientForm } from '@/components/ClientForm';
import { AppointmentList } from './AppointmentList';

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
    include: {
      patient: {
        include: {
          patient_reports: {
            orderBy: { created_at: 'desc' },
          },
        },
      },
    },
    orderBy: { appointment_date: 'asc' },
  });

  return (
    <div className="container mx-auto p-8 space-y-8">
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
              <h3 className="font-semibold text-lg mb-4">
                Today&apos;s Patients
              </h3>
              <AppointmentList appointments={appointments} />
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
