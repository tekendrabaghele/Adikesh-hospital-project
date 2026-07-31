'use client';

import { useOptimistic } from 'react';
import { ClientForm } from '@/components/ClientForm';
import { confirmAppointment, cancelAppointment } from './actions';
import { badge } from '@/lib/ui';

export function ReceptionistQueue({ initialQueue }: { initialQueue: any[] }) {
  const [optimisticQueue, addOptimisticUpdate] = useOptimistic(
    initialQueue,
    (state, update: { id: string; status: string }) => {
      return state.map((appt) =>
        appt.id === update.id ? { ...appt, status: update.status } : appt
      );
    }
  );

  if (optimisticQueue.length === 0) {
    return <p className="text-sm text-muted-foreground">No appointments scheduled today.</p>;
  }

  return (
    <ul className="space-y-3">
      {optimisticQueue.map((appt: any) => (
        <li key={appt.id} className="flex flex-wrap justify-between items-center gap-3 border-b border-border pb-3">
          <div>
            <p className="font-medium">
              {appt.patient.name}
              <span className="text-xs text-muted-foreground ml-2">{appt.patient.mobile_number}</span>
            </p>
            <p suppressHydrationWarning className="text-xs text-muted-foreground">
              Dr. {appt.doctor.name} — {new Date(appt.appointment_date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`${badge[appt.status] ?? 'text-xs font-medium px-2.5 py-0.5 rounded-full border border-border text-muted-foreground'}`}>
              {appt.status}
            </span>
            {appt.status === 'REQUESTED' && (
              <ClientForm 
                action={async (formData) => {
                  const id = formData.get('appointment_id') as string;
                  addOptimisticUpdate({ id, status: 'CONFIRMED' });
                  await confirmAppointment(formData);
                }} 
                successMessage="Appointment confirmed" 
                resetOnSuccess={false}
                disableOnSubmit={false}
              >
                <input type="hidden" name="appointment_id" value={appt.id} />
                <button type="submit" className="text-xs text-primary hover:underline font-medium group-disabled:opacity-50">Confirm</button>
              </ClientForm>
            )}
            {appt.status !== 'CANCELLED' && appt.status !== 'COMPLETED' && (
              <ClientForm 
                action={async (formData) => {
                  const id = formData.get('appointment_id') as string;
                  addOptimisticUpdate({ id, status: 'CANCELLED' });
                  await cancelAppointment(formData);
                }} 
                successMessage="Appointment cancelled" 
                resetOnSuccess={false}
                disableOnSubmit={false}
              >
                <input type="hidden" name="appointment_id" value={appt.id} />
                <button type="submit" className="text-xs text-destructive hover:underline group-disabled:opacity-50">Cancel</button>
              </ClientForm>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
