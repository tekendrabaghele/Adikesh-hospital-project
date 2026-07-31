# Walk-In Patient Registration Flow Improvement

The current Walk-In Registration form only collects a Name and Mobile number. This leads to incomplete patient profiles, which complicates report and prescription management later. 

## Goal
Improve the Walk-In Registration flow in the Receptionist Portal to:
1. Search and select existing patients by their mobile number to avoid duplicate entry.
2. Collect full registration details (Gender, Age, Email) for new patients.
3. Ensure a single complete patient record exists regardless of how the appointment was booked.

## Open Questions
- Is it acceptable to use the Mobile Number as the primary search key to look up existing patients during the Walk-In process? (The current database schema enforces uniqueness on `[hospital_id, mobile_number]`, so this is technically the safest approach).

## Proposed Changes

### `Source/app/receptionist/dashboard/WalkInBookingForm.tsx` (NEW Client Component)
- Create a new Client Component that replaces the simple static form currently in `ReceptionistDashboardPage`.
- **Search Step**: A dedicated input for the 10-digit mobile number with a "Search Patient" button.
- **Form State**: 
  - If a patient is found via search, their details (Name, Age, Gender, Email) will be automatically populated into the form.
  - If the patient is not found, the fields will remain blank for the receptionist to fill out.
- **Fields Added**: The form will be expanded to include `Age` (number), `Gender` (select dropdown), and `Email` (optional).

### `Source/app/receptionist/dashboard/page.tsx`
- Replace the raw `<ClientForm>` for walk-ins with the new `<WalkInBookingForm doctors={doctors} />` component.

### `Source/app/receptionist/dashboard/actions.ts`
- **[NEW]** `searchPatientByMobile(mobile: string)`: A new Server Action that queries the database for a patient using their mobile number and the receptionist's `hospital_id`.
- **[MODIFY]** `createWalkIn(formData: FormData)`: 
  - Extract the new fields (`gender`, `age`, `email`) from the `FormData`.
  - Update the `prisma.user.upsert` call to include these new fields in both the `create` block and the `update` block. 
  - Using `upsert` guarantees that even if a receptionist doesn't use the search button, the system will update the existing patient record instead of creating a duplicate.

## Verification Plan
### Automated Verification
- No automated tests required for this UI feature.

### Manual Verification
1. Log in as a Receptionist.
2. Enter an existing patient's mobile number and click "Search" -> Verify the fields autofill.
3. Enter a new mobile number -> Verify it shows "Patient not found" and allows data entry.
4. Fill out all fields (including Age/Gender) and submit the walk-in booking.
5. Check the database to ensure the newly created patient profile contains the Age and Gender fields.
