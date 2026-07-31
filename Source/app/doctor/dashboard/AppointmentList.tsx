'use client';

import { useState, useOptimistic } from 'react';
import { ClientForm } from '@/components/ClientForm';
import { updateAppointmentStatus, addPatientNote } from './actions';
import { Input } from '@/components/ui/input';
import { textarea } from '@/lib/ui';
import { Phone, ChevronDown, ChevronUp } from 'lucide-react';

export function AppointmentList({ appointments }: { appointments: any[] }) {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [optimisticAppointments, addOptimisticAppointment] = useOptimistic(
    appointments,
    (state, update: { id: string; status?: string; note?: string }) => {
      return state.map((app) =>
        app.id === update.id
          ? {
              ...app,
              status: update.status !== undefined ? update.status : app.status,
              notes: update.note !== undefined ? update.note : app.notes,
            }
          : app
      );
    }
  );

  const filtered = optimisticAppointments.filter((app) =>
    app.patient.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {appointments.length > 0 && (
        <Input
          type="search"
          placeholder="Search patients by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4"
        />
      )}

      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground mb-4">
          {appointments.length === 0
            ? 'No patients found for this date range.'
            : 'No matching patients found.'}
        </p>
      ) : (
        <ul className="space-y-4">
          {filtered.map((app: any) => {
            const isExpanded = expandedId === app.id;
            return (
              <li
                key={app.id}
                className="border border-border rounded-xl bg-card overflow-hidden transition-all"
              >
                {/* Header Row */}
                <div 
                  className="p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer hover:bg-accent/50 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : app.id)}
                >
                  <div className="flex-1 min-w-[200px]">
                    <p className="font-semibold text-lg">{app.patient.name}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                      <span suppressHydrationWarning className="bg-accent px-2 py-0.5 rounded">
                        {new Date(app.appointment_date).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                      {app.patient.mobile_number && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {app.patient.mobile_number}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                      app.status === 'COMPLETED' ? 'bg-primary/10 text-primary border border-primary/20' : 
                      app.status === 'CANCELLED' ? 'bg-destructive/10 text-destructive border border-destructive/20' : 
                      'bg-accent text-foreground border border-border'
                    }`}>
                      {app.status}
                    </span>
                    <button className="text-muted-foreground hover:text-primary transition-colors p-1">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details Pane */}
                {isExpanded && (
                  <div className="p-4 border-t border-border bg-accent/20 animate-in slide-in-from-top-2 duration-200">
                    
                    {/* Action Buttons */}
                    {app.status !== 'COMPLETED' && app.status !== 'CANCELLED' && (
                      <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Quick Actions</p>
                        <ClientForm
                          action={async (formData) => {
                            const id = formData.get('appointment_id') as string;
                            const status = formData.get('status') as string;
                            addOptimisticAppointment({ id, status });
                            await updateAppointmentStatus(formData);
                          }}
                          successMessage="Status updated"
                          resetOnSuccess={false}
                          disableOnSubmit={false}
                          className="flex gap-2 flex-wrap"
                        >
                          <input type="hidden" name="appointment_id" value={app.id} />
                          {app.status === 'REQUESTED' && (
                            <button
                              type="submit"
                              name="status"
                              value="CONFIRMED"
                              className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors shadow-sm"
                            >
                              Confirm Appointment
                            </button>
                          )}
                          <button
                            type="submit"
                            name="status"
                            value="COMPLETED"
                            className="text-sm bg-primary/10 text-primary border border-primary/30 px-4 py-2 rounded-md hover:bg-primary/20 transition-colors"
                          >
                            Mark Complete
                          </button>
                          <button
                            type="submit"
                            name="status"
                            value="CANCELLED"
                            className="text-sm bg-destructive/10 text-destructive border border-destructive/30 px-4 py-2 rounded-md hover:bg-destructive/20 transition-colors"
                          >
                            Cancel
                          </button>
                        </ClientForm>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Clinical Notes */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Clinical Notes</p>
                        <ClientForm
                          action={async (formData) => {
                            const id = formData.get('appointment_id') as string;
                            const note = formData.get('note') as string;
                            addOptimisticAppointment({ id, note });
                            await addPatientNote(formData);
                          }}
                          successMessage="Note saved successfully"
                          disableOnSubmit={false}
                          className="space-y-3"
                        >
                          <input type="hidden" name="appointment_id" value={app.id} />
                          <textarea
                            name="note"
                            rows={4}
                            required
                            defaultValue={app.notes || ''}
                            placeholder="Clinical notes, prescription, observations..."
                            className={textarea}
                          />
                          <button
                            type="submit"
                            className="text-sm bg-secondary text-secondary-foreground border border-border px-4 py-2 rounded-md hover:bg-secondary/80 transition-colors shadow-sm"
                          >
                            Save Note
                          </button>
                        </ClientForm>
                      </div>

                      {/* Lab Reports */}
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                          Lab Reports ({app.patient.patient_reports?.filter((r: any) => r.report_type !== 'NOTE').length || 0})
                        </p>
                        {app.patient.patient_reports?.filter((r: any) => r.report_type !== 'NOTE').length === 0 ? (
                          <div className="border border-dashed border-border rounded-lg p-6 flex items-center justify-center text-sm text-muted-foreground bg-background">
                            No lab reports available for this patient.
                          </div>
                        ) : (
                          <ul className="space-y-2">
                            {app.patient.patient_reports?.filter((r: any) => r.report_type !== 'NOTE').map((rep: any) => (
                              <li key={rep.id} className="text-sm bg-background border border-border rounded-md p-3 flex justify-between items-center shadow-sm">
                                <div>
                                  <span className="font-semibold block">{rep.report_type}</span>
                                  <span className="text-xs text-muted-foreground">{new Date(rep.created_at).toLocaleDateString()}</span>
                                </div>
                                <a
                                  href={`/api/reports/${rep.id}/download`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded hover:bg-primary/20 transition-colors font-medium"
                                >
                                  View File ↗
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                    
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
