'use client';

import { useOptimistic, useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ClientForm } from '@/components/ClientForm';
import { cancelAppointment } from './actions';

export function PatientAppointments({ initialAppointments }: { initialAppointments: any[] }) {
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true); }, []);

  const [optimisticAppointments, addOptimisticUpdate] = useOptimistic(
    initialAppointments,
    (state, idToCancel: string) => {
      // Optimistically remove the cancelled appointment from the list, or we could mark it as cancelled.
      // Usually, patient dashboard filters out cancelled, so we'll just remove it from optimistic state.
      return state.filter((appt) => appt.id !== idToCancel);
    }
  );

  if (optimisticAppointments.length === 0) {
    return (
      <p className="text-sm text-muted-foreground mb-4">
        You have no upcoming appointments.
      </p>
    );
  }

  return (
    <ul className="space-y-3 mb-4">
      {optimisticAppointments.map((app: any) => (
        <li
          key={app.id}
          className="text-sm border-b border-border pb-3 flex flex-col gap-2"
        >
          <div className="flex justify-between items-start gap-2">
            <div>
              Dr. {app.doctor.name} -{' '}
              {mounted ? (
                <>
                  {new Date(app.appointment_date).toLocaleDateString()}{' '}
                  {new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </>
              ) : (
                <span className="opacity-0">00/00/0000 00:00 AM</span>
              )}
              <span className="block mt-1 text-xs text-muted-foreground font-semibold">
                Status: {app.status}
              </span>
            </div>
            
            {(app.status === 'REQUESTED' || app.status === 'CONFIRMED') && (
              <ClientForm 
                action={async (formData) => {
                  const id = formData.get('appointment_id') as string;
                  addOptimisticUpdate(id);
                  await cancelAppointment(formData);
                }} 
                successMessage="Appointment cancelled"
                disableOnSubmit={false}
              >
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
  );
}
