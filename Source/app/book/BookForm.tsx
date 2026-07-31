'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ClientForm } from '@/components/ClientForm';
import { bookAppointment } from './actions';
import { getAvailableSlots } from './available-slots';
import { Button } from '@/components/ui/button';

export function BookForm({ 
  doctors, 
  defaultDoctorId = '',
  initialName = '',
  initialEmail = '',
  initialMobile = ''
}: { 
  doctors: { id: string; name: string }[];
  defaultDoctorId?: string;
  initialName?: string;
  initialEmail?: string;
  initialMobile?: string;
}) {
  const [doctorId, setDoctorId] = useState(defaultDoctorId);
  const [dateStr, setDateStr] = useState('');
  const [slots, setSlots] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (doctorId && dateStr) {
      let isMounted = true;
      queueMicrotask(() => {
        if (isMounted) setIsLoading(true);
      });
      getAvailableSlots(doctorId, dateStr)
        .then(available => {
          if (isMounted) {
            setSlots(available);
            setIsLoading(false);
          }
        })
        .catch(err => {
          console.error(err);
          if (isMounted) setIsLoading(false);
        });
      
      return () => { isMounted = false; };
    } else {
      queueMicrotask(() => setSlots([]));
    }
  }, [doctorId, dateStr]);

  // Restrict past dates in the date picker
  const today = new Date().toISOString().split('T')[0];

  return (
    <ClientForm action={bookAppointment} successMessage="Requesting appointment..." className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="name" className="text-sm font-medium">Full Name</label>
        <input id="name" name="name" required readOnly defaultValue={initialName}
          className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-not-allowed" />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">Email Address</label>
        <input id="email" name="email" type="email" required readOnly defaultValue={initialEmail}
          className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-not-allowed" />
      </div>

      <div className="space-y-2">
        <label htmlFor="mobile" className="text-sm font-medium">Mobile Number (10 digits)</label>
        <input id="mobile" name="mobile" type="tel" pattern="\d{10}" required readOnly defaultValue={initialMobile}
          className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring cursor-not-allowed" />
      </div>
      
      <div className="space-y-2">
        <label htmlFor="doctor_id" className="text-sm font-medium">Select Doctor</label>
        <select 
          id="doctor_id"
          name="doctor_id" 
          required
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="">-- Choose a Doctor --</option>
          {doctors.map(doc => (
            <option key={doc.id} value={doc.id}>Dr. {doc.name}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="date" className="text-sm font-medium">Date</label>
        <input 
          type="date" 
          id="date" 
          name="date" 
          min={today}
          required 
          value={dateStr}
          onChange={(e) => setDateStr(e.target.value)}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="time" className="text-sm font-medium">Time Slot</label>
        <select 
          id="time"
          name="time"
          required
          disabled={!doctorId || !dateStr || isLoading || slots.length === 0}
          className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
        >
          <option value="">
            {isLoading ? 'Loading slots...' : 
             (!doctorId || !dateStr) ? 'Select a doctor and date first' :
             slots.length === 0 ? 'No slots available on this date' :
             '-- Select a Time Slot --'}
          </option>
          {slots.map(slot => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
      </div>

      <Button type="submit" className="w-full mt-4 group-disabled:opacity-50" disabled={slots.length === 0 && !!dateStr && !!doctorId}>
        Request Appointment
      </Button>
      <Link href="/" className="block text-center text-sm text-muted-foreground mt-2 hover:underline">
        Cancel
      </Link>
    </ClientForm>
  );
}
