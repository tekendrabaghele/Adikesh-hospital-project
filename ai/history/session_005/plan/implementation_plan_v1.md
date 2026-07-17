# Patient Appointment Booking Feature

Now that our Firebase authentication is fully implemented and our users can log in, we will build out the core feature of the patient portal: **Appointment Booking**. 

This feature will allow a logged-in Patient to view available doctors and schedule an appointment. 

## User Review Required

> [!IMPORTANT]
> Since we do not have an active "Hospital" selector during registration, we will assume a default Hospital context for the time being, or pull the first hospital available in the database if necessary. 
> 
> We will also rely on Next.js Server Actions for data mutation instead of creating separate REST API routes for cleaner Next.js 14 architecture. 

## Open Questions

> [!WARNING]
> Do you want to add an explicit time-slot selection (e.g., 9:00 AM, 9:30 AM), or just a generic date and time picker for the MVP?

## Proposed Changes

### Database Layer

#### [MODIFY] [schema.prisma](file:///d:/projects/Clients/01_client/Source/prisma/schema.prisma)
No schema changes are strictly necessary right now, but we will create seed data for Doctors and a Hospital if they do not exist so we have someone to book an appointment with.

### Backend Actions

#### [NEW] [actions.ts](file:///d:/projects/Clients/01_client/Source/app/patient/dashboard/actions.ts)
- Implement `getDoctors()` to fetch a list of all active doctors.
- Implement `bookAppointment(doctorId, date)` to create an `Appointment` record in Prisma linked to the currently logged-in patient.

### Frontend Components

#### [NEW] [book/page.tsx](file:///d:/projects/Clients/01_client/Source/app/patient/dashboard/book/page.tsx)
- Create a new page dedicated to the booking flow.
- Will include a Doctor selection dropdown (or grid).
- Will include a Date/Time picker.
- Will submit data via the `bookAppointment` server action.

#### [MODIFY] [page.tsx](file:///d:/projects/Clients/01_client/Source/app/patient/dashboard/page.tsx)
- Update the "Upcoming Appointments" section to actually fetch and display `Appointment` records for the logged-in user from Prisma.
- Update the "Book Appointment" button to link to `/patient/dashboard/book`.

## Verification Plan

### Automated Tests
- N/A for this phase (relying on manual UI testing).

### Manual Verification
- Log in as a patient.
- Navigate to the dashboard and click "Book Appointment".
- Select a doctor and a date/time.
- Submit the form and verify the new appointment appears on the patient's dashboard.
- Verify the appointment record is created in the Prisma database (`dev.db`).
