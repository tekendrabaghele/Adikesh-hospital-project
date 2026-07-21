# Optimistic UI Updates Implementation Plan

The goal is to identify user actions (likes, toggles, adds, edits, deletes) that currently wait for the server response before updating the screen, and make them optimistic. The UI should update immediately as if the action succeeded, and reconcile with the server result (rolling back gracefully on failure).

## User Review Required
No breaking changes to the database or APIs are required. This is purely a UI enhancement to make the application feel more responsive (instant feedback).

## Open Questions
- Should I also apply optimistic updates to Admin data pages (Departments, Services, Announcements)? Or just the high-frequency user actions on the dashboards (Appointments, Queue, Notes)? (The plan currently targets the core dashboards for doctors, receptionists, and patients).

## Proposed Changes

We will extract the interactive list views from Server Components into Client Components and implement React's `useOptimistic` hook. We will also update `ClientForm` slightly if needed to ensure errors are propagated correctly so `useOptimistic` rolls back gracefully.

### Components / ClientForm

#### [MODIFY] `ClientForm.tsx` (file:///Users/tekendrabaghele/projects/01_client%20codex/Source/components/ClientForm.tsx)
- Ensure that the error handling in `ClientForm` correctly allows the transition to finish, which triggers `useOptimistic` rollback.
- Provide a clear toast message on error so the user isn't misled when a rollback occurs.

### Doctor Dashboard

#### [MODIFY] `AppointmentList.tsx` (file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/doctor/dashboard/AppointmentList.tsx)
- Wrap `appointments` in `useOptimistic`.
- Create wrappers around `updateAppointmentStatus` and `addPatientNote` server actions.
- In the wrapper, call `addOptimistic({ ... })` before calling the server action.
- Ensure the UI correctly reflects optimistic state (e.g. status changes immediately, notes are instantly visible).

### Receptionist Dashboard

#### [MODIFY] `page.tsx` (file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/receptionist/dashboard/page.tsx)
- Extract the Today's Queue section into a new `ReceptionistQueue` client component.
#### [NEW] `ReceptionistQueue.tsx` (file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/receptionist/dashboard/ReceptionistQueue.tsx)
- Implement `useOptimistic` for the `queue` array.
- Wrap `confirmAppointment` and `cancelAppointment` actions to instantly update the appointment status in the queue.

### Patient Dashboard

#### [MODIFY] `page.tsx` (file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/patient/dashboard/page.tsx)
- Extract the Upcoming Appointments list into a new `PatientAppointments` client component.
#### [NEW] `PatientAppointments.tsx` (file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/patient/dashboard/PatientAppointments.tsx)
- Implement `useOptimistic` for the patient's appointments.
- Wrap the `cancelAppointment` action to immediately hide or mark the appointment as cancelled.

## Verification Plan

### Manual Verification
- Log in as Doctor, update an appointment status, and verify the status badge changes instantly.
- Disconnect network or simulate an error in the server action and verify the status rolls back with an error toast.
- Log in as Receptionist, confirm an appointment, and verify instant UI update.
- Log in as Patient, cancel an appointment, and verify it updates instantly.
