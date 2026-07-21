# Doctor Dashboard Polishing Implementation Plan

## Goal
Enhance the Doctor Dashboard to allow filtering patients by a specific date range, explicitly display the patient's phone number alongside their name, and organize all clinical actions/notes into a clean, expandable details pane.

## Proposed Changes

1. **Date Range Filtering (`Source/app/doctor/dashboard/page.tsx`)**:
   - Modify the page to read `searchParams` for `from` and `to` dates.
   - By default, it will continue to show "Today's Patients".
   - If a custom date range is provided in the URL, Prisma will query all appointments within that window.
   - We will introduce a new `<DateRangeFilter>` client component at the top of the dashboard to let doctors pick the exact start and end dates.

2. **Patient Info & UI Redesign (`Source/app/doctor/dashboard/AppointmentList.tsx`)**:
   - **Contact Info**: The patient's mobile number will be fetched from the database and displayed prominently next to or below their name in the list.
   - **Expand Details Button**: We will remove the clunky, disjointed `<details>` tags for notes and reports.
   - **Unified Details Pane**: Instead, each row will have a clean "Expand Details" button. When clicked, it will slide down to reveal:
     - The status action buttons (Confirm / Complete / Cancel).
     - The Clinical Notes textarea.
     - The list of uploaded Lab Reports.
   - We will use Tailwind CSS and Lucide React icons (like `ChevronDown`, `Phone`) to make the UI look polished and enterprise-grade.

## User Review Required
> [!IMPORTANT]
> To keep the application extremely fast and avoid unnecessary dependencies, I plan to use native browser `<input type="date">` elements for the date picker. They are fully accessible and look great on both mobile and desktop. 
> 
> Does this unified "Expandable Pane" approach and native date picker sound good to you?

## Verification Plan
- Visit the Doctor Dashboard (`/doctor/dashboard`).
- Verify the new Date Range filters appear and successfully filter past/future appointments when submitted.
- Verify the patient's mobile number is now visible in the list.
- Click "Expand Details" on a patient and verify the clinical actions, notes, and lab reports are cleanly grouped inside the dropdown pane.
