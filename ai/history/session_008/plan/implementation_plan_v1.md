# Minimal Appointment Booking

The next logical step for the system is allowing patients to book appointments. 

In Ponytail mode, we skip the calendar library, the time slot matrices, and the REST API endpoints. We will use a native HTML form with `<input type="date">` and a single Next.js Server Action to write directly to the database.

## Proposed Changes

### Patient Booking Flow
#### [NEW] `Source/app/patient/book/page.tsx`
A simple form with a native date/time picker and a dropdown for available doctors. It calls `bookAppointment`.

#### [NEW] `Source/app/patient/book/actions.ts`
A Server Action (`"use server"`) to validate session and insert the new `Appointment` directly via Prisma, then `revalidatePath('/patient/dashboard')` and redirect.

#### [MODIFY] `Source/app/patient/dashboard/page.tsx`
Update the dummy "Book Appointment" button to a `<Link href="/patient/book">`.

## Verification Plan

### Manual Verification
1. I will log in as a PATIENT.
2. Click "Book Appointment".
3. Select a Doctor, Date, and Time.
4. Submit the form.
5. Verify the appointment shows up on the Patient Dashboard and the Doctor Dashboard.
