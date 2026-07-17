import { redirect } from 'next/navigation';
import { getServerUser } from '@/lib/auth/server-user';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import prisma from '@/utils/db';
import { updateAppointmentStatus, addPatientNote } from './actions';
import { ClientForm } from '@/components/ClientForm';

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
              {appointments.length === 0 ? (
                <p className="text-sm text-muted-foreground mb-4">
                  You have no patients scheduled today.
                </p>
              ) : (
                <ul className="space-y-4">
                  {appointments.map((app: any) => (
                    <li
                      key={app.id}
                      className="border border-border rounded-lg p-4 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{app.patient.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(app.appointment_date).toLocaleTimeString(
                              [],
                              { hour: '2-digit', minute: '2-digit' }
                            )}
                          </p>
                        </div>
                        <span className="text-primary text-xs border border-primary px-2 rounded-full flex items-center">
                          {app.status}
                        </span>
                      </div>

                      {/* Step 2: Status update */}
                      {app.status !== 'COMPLETED' && app.status !== 'CANCELLED' && (
                        <ClientForm action={updateAppointmentStatus} successMessage="Status updated" resetOnSuccess={false} className="flex gap-2 flex-wrap">
                          <input type="hidden" name="appointment_id" value={app.id} />
                          {app.status === 'REQUESTED' && (
                            <button
                              name="status"
                              value="CONFIRMED"
                              className="text-xs bg-primary/10 text-primary border border-primary/30 px-3 py-1 rounded hover:bg-primary/20 transition-colors group-disabled:opacity-50"
                            >
                              Confirm
                            </button>
                          )}
                          <button
                            name="status"
                            value="COMPLETED"
                            className="text-xs bg-green-500/10 text-green-600 border border-green-500/30 px-3 py-1 rounded hover:bg-green-500/20 transition-colors group-disabled:opacity-50"
                          >
                            Mark Complete
                          </button>
                          <button
                            name="status"
                            value="CANCELLED"
                            className="text-xs bg-destructive/10 text-destructive border border-destructive/30 px-3 py-1 rounded hover:bg-destructive/20 transition-colors group-disabled:opacity-50"
                          >
                            Cancel
                          </button>
                        </ClientForm>
                      )}

                      {/* Step 3: Add patient note */}
                      <details className="text-sm">
                        <summary className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                          Add Note for {app.patient.name}
                        </summary>
                        <ClientForm action={addPatientNote} successMessage="Note saved successfully" className="mt-2 space-y-2">
                          <input type="hidden" name="patient_id" value={app.patient.id} />
                          <textarea
                            name="note"
                            rows={3}
                            required
                            placeholder="Clinical notes, prescription, observations..."
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                          />
                          <button
                            type="submit"
                            className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded hover:opacity-90 transition-opacity group-disabled:opacity-50"
                          >
                            Save Note
                          </button>
                        </ClientForm>
                      </details>

                      {/* Step 4: View Reports */}
                      <details className="text-sm">
                        <summary className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                          View Reports ({app.patient.patient_reports?.length || 0})
                        </summary>
                        {app.patient.patient_reports?.length === 0 ? (
                          <p className="mt-2 text-xs text-muted-foreground">No reports available.</p>
                        ) : (
                          <ul className="mt-2 space-y-2 pl-2 border-l border-border">
                            {app.patient.patient_reports.map((rep: any) => (
                              <li key={rep.id} className="text-xs">
                                <span className="font-medium">{rep.report_type}</span> —{' '}
                                {new Date(rep.created_at).toLocaleDateString()}
                                {rep.report_type === 'NOTE' ? (
                                  <div className="mt-1 p-2 bg-secondary/50 rounded-md whitespace-pre-wrap">
                                    {rep.file_url}
                                  </div>
                                ) : (
                                  <a
                                    href={rep.file_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ml-2 text-primary hover:underline"
                                  >
                                    View File ↗
                                  </a>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}
                      </details>
                    </li>
                  ))}
                </ul>
              )}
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
