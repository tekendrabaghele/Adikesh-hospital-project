# Walk-In Registration Update: Walkthrough

The Walk-In Registration Flow on the Receptionist Dashboard has been upgraded from a basic form into a robust patient onboarding and selection tool.

## Key Changes

### 1. Smart Patient Search
The Walk-In form now features a **Search Existing Patient** field at the top.
- Receptionists can search using the patient's **Mobile Number**, **Email**, or **Name**.
- The search instantly queries the database to find matches, displaying their basic information (Name, Mobile, Email, Gender, Age).
- Clicking "Select" on a matched patient auto-fills the registration form and visually confirms the patient being booked.

### 2. Full Patient Profiles for Walk-Ins
The walk-in form now captures the complete patient profile details rather than just the name and phone number.
- Added **Email** field.
- Added **Gender** dropdown.
- Added **Age** input.

> [!NOTE]
> **Email Login Support:** If a receptionist enters an Email address for a patient during a walk-in, that patient can later use the web portal to log in via that email (through Firebase Auth). The system will safely auto-link their existing hospital record, allowing them full access to their medical data, reports, and history.

### 3. Safe Upserts (No Duplicates)
When the receptionist submits the Walk-In Booking, the backend securely uses a database `upsert` mechanism keyed on their mobile number and hospital ID.
- **If the patient exists:** Their profile (Age, Gender, Email) is updated if new info was provided, and the appointment is linked.
- **If the patient is new:** A fresh, complete patient profile is created before scheduling the appointment.
- **Result:** There is always exactly one unified patient record, maintaining a clean medical history across all visits.

## Technical Details (Files Changed)
- **`WalkInBookingForm.tsx` (NEW)**: A new interactive Client Component handling search debouncing, state, and auto-filling the form.
- **`actions.ts`**: Introduced the `searchPatients` server action; updated `createWalkIn` to extract and process gender, age, and email.
- **`page.tsx`**: Replaced the static walk-in UI block with the dynamic `<WalkInBookingForm />`.
