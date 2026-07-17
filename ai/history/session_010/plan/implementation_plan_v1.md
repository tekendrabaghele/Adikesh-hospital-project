# Public Appointment Booking & Registration Sync

The goal is to allow anyone to book an appointment publicly without logging in. Users will only need to log in when they want to securely view and download their lab reports. We will link their public bookings to their account when they eventually register by matching their mobile number.

## User Review Required

> [!IMPORTANT]
> Since anyone can book an appointment publicly using just a name and a mobile number, we need to ensure that someone else cannot maliciously register an account using someone else's mobile number to steal their lab reports. 
> 
> **Current mitigation:** The registration process requires the user to verify their email address. However, it does not currently send an SMS OTP to verify the mobile number (due to SMS gateway costs/setup). 
> 
> Is it acceptable for now to simply trust the mobile number provided during email registration, or do you have a different verification method in mind for the future?

## Proposed Changes

---

### Public Booking Interface

Move the booking page from the protected patient dashboard area to a public route, and add fields for the user to identify themselves.

#### [NEW] `app/book/page.tsx`
- Remove the `getServerUser()` authentication check.
- Add "Full Name" and "Mobile Number" input fields to the booking form.
- Fetch the list of available doctors directly from the database for the dropdown.

#### [NEW] `app/book/actions.ts`
- Create a public `bookAppointment` Server Action.
- Take the provided Name and Mobile Number and `upsert` (update or insert) a `PATIENT` record in the database.
- If the patient already exists (from a previous walk-in or booking), we reuse their ID.
- Create the `REQUESTED` appointment linked to that patient.

#### [DELETE] `app/patient/book/page.tsx` & `app/patient/book/actions.ts`
- Remove the old authenticated-only booking flow.

---

### Registration Linking Logic

When a patient decides they want to view their reports, they will register for an account using Firebase (Email/Password). We need to link their new login to their past public bookings.

#### [MODIFY] `app/api/auth/register/route.ts`
- Update the registration logic to query the database for an existing patient using the provided `mobile_number`.
- If a patient record is found that does **not** have a `firebase_uid` (meaning it was created via public booking or by a receptionist), we will **UPDATE** that record with the new Firebase UID and Email address.
- If no record is found, we will create a brand new one as usual.

---

### Navigation Updates

#### [MODIFY] `components/layout/Header.tsx`
- Add a prominent "Book Appointment" button to the public navigation bar for non-logged-in users.
- Update the Patient Dashboard sidebar link to point to the new `/book` route instead of `/patient/book`.

## Verification Plan

### Manual Verification
1. Open the app in an Incognito window (not logged in).
2. Click "Book Appointment" in the header and submit the form with a specific Mobile Number.
3. Verify in the Receptionist dashboard that the appointment appears in the queue.
4. Register a new account using that exact same Mobile Number.
5. Log in to the new Patient Dashboard and verify that the publicly booked appointment appears under "Upcoming Appointments".