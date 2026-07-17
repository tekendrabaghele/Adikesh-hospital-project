# Appointment Slot Conflict Checking

The goal is to prevent patients from double-booking the same doctor at the same time, and to standardize appointment times into specific intervals (slots) instead of allowing any freeform time (like 10:07 AM).

## User Review Required

> [!IMPORTANT]
> **Slot Duration & Operating Hours**
> I will standardize appointments into **30-minute slots**. 
> The system will assume standard operating hours of **09:00 AM to 05:00 PM** (09:00 to 17:00).
> If you need different slot lengths (e.g. 15 mins) or different operating hours, please let me know before I begin execution!

## Proposed Changes

---

### 1. Dynamic Available Slots API

We need a way for the frontend to ask the database "What times are available for Dr. Smith on October 12th?"

#### [NEW] `Source/app/book/available-slots.ts` (Server Action)
- Create a Server Action `getAvailableSlots(doctorId: string, dateStr: string)`.
- It will query the database for all existing appointments for that doctor on that specific date.
- It will generate a list of all possible 30-minute slots between 09:00 and 17:00.
- It will filter out any slots that exist in the database (or are in the past, if the date is today) and return the available array (e.g. `['09:00', '09:30', '10:30']`).

---

### 2. Interactive Booking UI

The current booking form uses a basic HTML form with a freeform `<input type="time">`. This needs to be upgraded to an interactive React Client Component to react to Date/Doctor selections.

#### [MODIFY] `Source/app/book/page.tsx`
- Convert the form into a Client Component (or extract the form into `BookForm.tsx` as a Client Component).
- Add state for `selectedDoctor` and `selectedDate`.
- When both are selected, call `getAvailableSlots()`.
- Replace the freeform `type="time"` input with a dynamic Dropdown (or a grid of buttons) showing only the available slots.
- Show a loading state while fetching slots.

---

### 3. Backend Enforcement

We cannot rely purely on the frontend. We must validate the slot on the server to prevent race conditions or manipulation.

#### [MODIFY] `Source/app/book/actions.ts`
- Enhance `bookAppointment()`:
  - Verify that the submitted time is exactly on a 30-minute boundary.
  - The database currently uses a Prisma `@@unique([doctor_id, appointment_date])` constraint, which provides race-condition safety. We will keep this!
  - If a race condition occurs (two people click book at the exact same millisecond), Prisma will throw a `P2002` error, and we will catch it and return a friendly error message: "This slot was just taken. Please select another."

## Verification Plan

### Automated Tests
- Run `npm run build` and `npx tsc --noEmit`.

### Manual Verification
1. Navigate to `/book`.
2. Select a Doctor and a Date.
3. Verify that the Time dropdown correctly populates with 30-minute slots (09:00 to 16:30).
4. Book an appointment for 10:00 AM.
5. Refresh the page and select the same Doctor and Date.
6. Verify that 10:00 AM is completely missing from the Time dropdown.
