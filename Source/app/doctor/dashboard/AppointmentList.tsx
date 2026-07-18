'use client';

import { useState } from 'react';
import { ClientForm } from '@/components/ClientForm';
import { updateAppointmentStatus, addPatientNote } from './actions';
import { Input } from '@/components/ui/input';

export function AppointmentList({ appointments }: { appointments: any[] }) {
  const [search, setSearch] = useState('');

  // ponytail: client-side filter is fine here, avoid server roundtrips
  const filtered = appointments.filter((app) =>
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
            ? 'You have no patients scheduled today.'
            : 'No matching patients found.'}
        </p>
      ) : (
        <ul className="space-y-4">
          {filtered.map((app: any) => (
            <li
              key={app.id}
              className="border border-border rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{app.patient.name}</p>
                  <p className="text-xs text-muted-foreground" suppressHydrationWarning>
                    {new Date(app.appointment_date).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <span className="text-primary text-xs border border-primary px-2 rounded-full flex items-center">
                  {app.status}
                </span>
              </div>

              {app.status !== 'COMPLETED' && app.status !== 'CANCELLED' && (
                <ClientForm
                  action={updateAppointmentStatus}
                  successMessage="Status updated"
                  resetOnSuccess={false}
                  className="flex gap-2 flex-wrap"
                >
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

              <details className="text-sm">
                <summary className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                  Add Note for {app.patient.name}
                </summary>
                <ClientForm
                  action={addPatientNote}
                  successMessage="Note saved successfully"
                  className="mt-2 space-y-2"
                >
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

              <details className="text-sm">
                <summary className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors">
                  View Reports ({app.patient.patient_reports?.length || 0})
                </summary>
                {app.patient.patient_reports?.length === 0 ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    No reports available.
                  </p>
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
    </div>
  );
}
