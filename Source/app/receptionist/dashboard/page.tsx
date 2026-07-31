import { requireRole } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import prisma from '@/utils/db';
import { createWalkIn } from './actions';
import { ClientForm } from '@/components/ClientForm';
import { ReceptionistQueue } from './ReceptionistQueue';
import { WalkInBookingForm } from './WalkInBookingForm';

export default async function ReceptionistDashboardPage() {
  const user = await requireRole('RECEPTIONIST');

  // ponytail: upcoming appointments across all doctors in this hospital (next 30 days)
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const end   = new Date(); 
  end.setDate(end.getDate() + 30);
  end.setHours(23, 59, 59, 999);

  const [queue, doctors] = await Promise.all([
    prisma.appointment.findMany({
      where: { hospital_id: user.hospital_id, appointment_date: { gte: start, lte: end } },
      include: { patient: { select: { name: true, mobile_number: true } }, doctor: { select: { name: true } } },
      orderBy: { appointment_date: 'asc' },
    }),
    prisma.user.findMany({
      where: { hospital_id: user.hospital_id, role: 'DOCTOR', status: 'ACTIVE' },
      select: { id: true, name: true },
    }),
  ]);



  return (
    <DashboardShell
      className="max-w-5xl"
      title="Reception Portal"
      subtitle={`${user.name} — ${user.hospital?.name || 'Adikesh Hospital'}`}
    >

          {/* Walk-in Booking */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">Register Walk-In</h3>
              <WalkInBookingForm doctors={doctors} />
            </CardContent>
          </Card>

          {/* Upcoming Queue */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">
                Upcoming Appointments <span className="text-sm font-normal text-muted-foreground">({queue.length} appointments)</span>
              </h3>
              {queue.length === 0 ? (
                <p className="text-sm text-muted-foreground">No upcoming appointments scheduled.</p>
              ) : (
                <ReceptionistQueue initialQueue={queue} />
              )}
            </CardContent>
          </Card>

          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">Logout</Button>
          </form>
    </DashboardShell>
  );
}
