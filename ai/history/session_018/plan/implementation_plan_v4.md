# Dashboard Polishing Implementation Plan (Doctor & Admin)

## Goal
Enhance BOTH the Doctor and Admin dashboards with a Date Range Filter, display patient contact info, and introduce a clean, expandable details pane for managing patients.

## Proposed Changes

1. **Global Date Range Filter**:
   - Create a `<DateRangeFilter>` client component (using native browser `<input type="date">` for speed and lightweight footprint).
   - Placing it at the top of both dashboards. It will seamlessly update the page URL with `?from=...&to=...`.

2. **Doctor Dashboard (`Source/app/doctor/dashboard/...`)**:
   - The date range filter will dictate which **Appointments** are fetched.
   - Update `AppointmentList.tsx` to explicitly show the patient's **mobile number**.
   - Convert the inline buttons/notes into a unified **"Expand Details"** sliding pane for a much cleaner UX.

3. **Admin Dashboard (`Source/app/admin/dashboard/...`)**:
   - The date range filter will dictate which **Patients** are fetched (filtered by their registration date / `created_at`). It will also update the appointment metrics at the top of the dashboard.
   - Extract the "Recent Patients" list into a dedicated `<AdminPatientList>` client component.
   - Add the same **"Expand Details"** sliding pane. When the Admin expands a patient, they can:
     - View full details (Name, Email, Mobile).
     - Edit the patient's contact info.
     - Remove the patient.

## User Review Required
> [!IMPORTANT]
> In the Admin Dashboard, I will filter the "Recent Patients" list based on the date they registered (`created_at`) when a date range is selected. I will also add the ability to Edit the patient's details inside the new Expand pane.
> 
> Please review and approve these additions, and I will execute the changes across both dashboards!

## Verification Plan
- Visit the Doctor Dashboard and verify Date Filtering on appointments, plus the new Expand pane.
- Visit the Admin Dashboard and verify Date Filtering on patients/metrics, plus the new Expand pane for editing/removing patients.
