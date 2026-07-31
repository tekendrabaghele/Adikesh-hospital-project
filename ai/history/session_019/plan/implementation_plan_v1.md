# Goal Description

The objective is to modify the "New Patients" metric card on the Admin Dashboard to strictly display today's count and make it clickable. Clicking this card will navigate the admin to a brand new `/admin/patients` page. This new page will act as a historical drill-down view, displaying all patients grouped first by Doctor, then organized by Appointment Date, and finally showing the patient's name with an expandable details section.

## User Review Required

- **Data Grouping via Appointments**: Because patients don't have a strict "assigned doctor" in the database unless they book an appointment, this list will only show patients who *have* booked appointments with doctors. (Patients who registered but never booked won't appear under a specific doctor). Is this acceptable, or should we include an "Unassigned Patients" fallback card?
- **Performance**: Fetching *all* patients till now in one massive tree might get large over years. We will group them elegantly, but I'll pull the full dataset as requested. 

## Proposed Changes

### Dashboard Updates
#### [MODIFY] `Source/app/admin/dashboard/page.tsx`
- Wrap the "New Patients" Card in a `<Link href="/admin/patients">`.
- Add a hover effect (`hover:scale-105 transition-transform cursor-pointer`) to indicate it's clickable.
- Update the title logic to explicitly state "Today's New Patients" when no custom date filter is applied.

### New Patient Drilldown Page
#### [NEW] `Source/app/admin/patients/page.tsx`
- Create a new Server Component that protects the route for `ADMIN`.
- Execute a deep Prisma query to fetch all `DOCTOR` users, including their `doctor_appointments` and the associated `patient` relation.
- Pass this structured data to a Client Component for interactive rendering.

#### [NEW] `Source/app/admin/patients/DoctorPatientList.tsx`
- Create an interactive Client Component using nested UI (Accordions or toggleable cards).
- **Level 1 (Doctors)**: Display cards for each Doctor. Clicking expands their section.
- **Level 2 (Dates)**: Inside the expanded doctor, group the appointments by `appointment_date` (e.g., "August 15, 2026").
- **Level 3 (Patients)**: List only the Patient Names under each date.
- **Level 4 (Details)**: Add a "View Details" button next to the name that expands to reveal the patient's Mobile Number, Email, Registration Date, and specific Appointment Notes.

## Verification Plan

### Manual Verification
1. Open the Admin Dashboard.
2. Verify the New Patients card says "Today's New Patients" (or Filtered if dates are selected) and is clickable.
3. Click the card and verify it navigates to `/admin/patients`.
4. Verify the page renders a list of Doctors.
5. Click a Doctor to expand and verify patients are grouped by Date.
6. Expand a specific patient to verify their detailed contact info is displayed cleanly.