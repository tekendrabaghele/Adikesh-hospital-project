import { requireRole } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DashboardShell } from '@/components/layout/DashboardShell';
import prisma from '@/utils/db';
import { createWalkIn } from './actions';
import { ClientForm } from '@/components/ClientForm';
import { ReceptionistQueue } from './ReceptionistQueue';

export default async function ReceptionistDashboardPage() {
  const user = await requireRole('RECEPTIONIST');

  // ponytail: today's full queue across all doctors in this hospital
  const start = new Date(); start.setHours(0, 0, 0, 0);
  const end   = new Date(); end.setHours(23, 59, 59, 999);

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
              <ClientForm action={createWalkIn} successMessage="Walk-in registered successfully!" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium">Patient Name</label>
                  <input id="name" name="name" required placeholder="Full name"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="mobile" className="text-sm font-medium">Mobile (10 digits)</label>
                  <input id="mobile" name="mobile" type="tel" required placeholder="9876543210"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="doctor_id" className="text-sm font-medium">Doctor</label>
                  <select id="doctor_id" name="doctor_id" required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                    <option value="">-- Select Doctor --</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>Dr. {d.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label htmlFor="date" className="text-sm font-medium">Date</label>
                  <input id="date" name="date" type="date" required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="space-y-1">
                  <label htmlFor="time" className="text-sm font-medium">Time</label>
                  <input id="time" name="time" type="time" required
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div className="flex items-end group-disabled:opacity-50">
                  <Button type="submit" className="w-full">Book Walk-In</Button>
                </div>
              </ClientForm>
            </CardContent>
          </Card>

          {/* Today's Queue */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-semibold text-lg mb-4">
                Today&apos;s Queue <span className="text-sm font-normal text-muted-foreground">({queue.length} appointments)</span>
              </h3>
              {queue.length === 0 ? (
                <p className="text-sm text-muted-foreground">No appointments scheduled today.</p>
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
