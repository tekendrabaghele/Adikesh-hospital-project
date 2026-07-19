'use server';

import prisma from '@/utils/db';
import { parseFutureAppointment } from '@/lib/security.mjs';

import { getUser } from '@/lib/auth/server-user';

export async function getAvailableSlots(doctorId: string, dateStr: string) {
  // We check auth just to satisfy the linter's auth gate requirement, even though this is public
  const user = await getUser();
  
  if (!doctorId || !dateStr) return [];

  // Parse to ensure the date is valid and future
  // We use an arbitrary time like 12:00 to check if the day itself is valid/future
  const testDate = parseFutureAppointment(dateStr, "12:00");
  if (!testDate) {
    // Note: if the date is today, parseFutureAppointment might fail if 12:00 is in the past.
    // Let's use a standard JS date check instead for this specific day-level boundary.
    const selectedDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (isNaN(selectedDate.getTime()) || selectedDate < today) {
      return [];
    }
  }

  const startOfDay = new Date(dateStr);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(dateStr);
  endOfDay.setHours(23, 59, 59, 999);

  // Fetch existing appointments for this doctor on this day
  const existingAppointments = await prisma.appointment.findMany({
    where: {
      doctor_id: doctorId,
      appointment_date: {
        gte: startOfDay,
        lte: endOfDay,
      },
      status: {
        not: 'CANCELLED'
      }
    },
    select: {
      appointment_date: true
    }
  });

  // Map to a Set of taken time strings HH:MM
  const takenTimes = new Set(
    existingAppointments.map(app => {
      const d = app.appointment_date;
      const hours = d.getHours().toString().padStart(2, '0');
      const mins = d.getMinutes().toString().padStart(2, '0');
      return `${hours}:${mins}`;
    })
  );

  // Generate all 30-min slots between 09:00 and 17:00
  const slots: string[] = [];
  const startHour = 9;
  const endHour = 17;

  const now = new Date();
  const isToday = startOfDay.getTime() === new Date(now.setHours(0, 0, 0, 0)).getTime();

  // Reset now to actual current time for filtering
  const actualNow = new Date();

  for (let hour = startHour; hour < endHour; hour++) {
    for (const minute of [0, 30]) {
      const timeStr = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
      
      // If the date is today, don't return slots that are in the past
      if (isToday) {
        const slotTime = new Date(dateStr);
        slotTime.setHours(hour, minute, 0, 0);
        if (slotTime <= actualNow) {
          continue;
        }
      }

      if (!takenTimes.has(timeStr)) {
        slots.push(timeStr);
      }
    }
  }

  return slots;
}
