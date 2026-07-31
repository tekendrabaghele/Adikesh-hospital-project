import { requireRole } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import prisma from '@/utils/db';
import { updateAppointmentStatus, addPatientNote } from './actions';
import { ClientForm } from '@/components/ClientForm';
import { AppointmentList } from './AppointmentList';
import { DateRangeFilter } from '@/components/DateRangeFilter';

export default async function DoctorDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  const user = await requireRole('DOCTOR');
  const { from, to } = await searchParams;

  // Determine date range for filtering
  let startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  
  let endOfDay = new Date();
  endOfDay.setDate(endOfDay.getDate() + 30); // Default to next 30 days to show upcoming bookings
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
    <DashboardShell
      title={`Dr. ${user.name}`}
      subtitle={`Doctor Portal - ${user.hospital?.name || 'Adikesh Hospital'}`}
    >
          <div className="mb-6">
            <DateRangeFilter />
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">
                {from || to ? 'Filtered Patients' : "Today's Patients"}
              </h3>
              <AppointmentList appointments={appointments} />
            </CardContent>
          </Card>

          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">
              Logout
            </Button>
          </form>
    </DashboardShell>
  );
}
