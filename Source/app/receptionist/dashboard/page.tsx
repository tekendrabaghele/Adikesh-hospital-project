import { redirect } from 'next/navigation';
import { getServerUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';
import { createWalkIn, cancelAppointment, confirmAppointment } from './actions';
import { ClientForm } from '@/components/ClientForm';

export default async function ReceptionistDashboardPage() {
  const user = await getServerUser();
  if (!user || user.role !== 'RECEPTIONIST') redirect('/login');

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

  const statusColor: Record<string, string> = {
    REQUESTED:  'bg-yellow-500/10 text-yellow-600 border-yellow-500/30',
    CONFIRMED:  'bg-primary/10 text-primary border-primary/30',
    COMPLETED:  'bg-green-500/10 text-green-600 border-green-500/30',
    CANCELLED:  'bg-destructive/10 text-destructive border-destructive/30',
  };

  return (
    <div className="container mx-auto p-8 space-y-8">
      <Card className="max-w-5xl mx-auto mt-8 glass">
        <CardHeader>
          <CardTitle className="text-3xl text-primary">Reception Portal</CardTitle>
          <p className="text-muted-foreground">
            {user.name} — {user.hospital?.name || 'Adikesh Hospital'}
          </p>
        </CardHeader>
        <CardContent className="space-y-8">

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
                <ul className="space-y-3">
                  {queue.map((appt: any) => (
                    <li key={appt.id} className="flex flex-wrap justify-between items-center gap-3 border-b border-border pb-3">
                      <div>
                        <p className="font-medium">{appt.patient.name}
                          <span className="text-xs text-muted-foreground ml-2">{appt.patient.mobile_number}</span>
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Dr. {appt.doctor.name} — {new Date(appt.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs border px-2 py-0.5 rounded-full ${statusColor[appt.status] ?? ''}`}>
                          {appt.status}
                        </span>
                        {appt.status === 'REQUESTED' && (
                          <ClientForm action={confirmAppointment} successMessage="Appointment confirmed" resetOnSuccess={false}>
                            <input type="hidden" name="appointment_id" value={appt.id} />
                            <button className="text-xs text-green-600 hover:underline font-medium group-disabled:opacity-50">Confirm</button>
                          </ClientForm>
                        )}
                        {appt.status !== 'CANCELLED' && appt.status !== 'COMPLETED' && (
                          <ClientForm action={cancelAppointment} successMessage="Appointment cancelled" resetOnSuccess={false}>
                            <input type="hidden" name="appointment_id" value={appt.id} />
                            <button className="text-xs text-destructive hover:underline group-disabled:opacity-50">Cancel</button>
                          </ClientForm>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>

          <form action="/api/auth/logout" method="POST">
            <Button variant="destructive" type="submit">Logout</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
