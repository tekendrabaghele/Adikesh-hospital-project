# Registration & Profile Completion Flow

The patient registration flow has been streamlined, and a mandatory profile completion step is now enforced before appointments can be booked.

## 1. Simplified Registration
Patients can now register quickly by providing **only an Email and Password**. 
The "Full Name" and "Mobile Number" requirements have been removed from the `/register` page and from the backend API.

## 2. Mandatory Profile Completion
After successfully registering (or logging in via a minimal OAuth flow), when patients attempt to book an appointment, the system enforces a strict profile check.
If any of the following details are missing, the patient is redirected to a new **`/profile`** completion page:
- Full Name
- Mobile Number (exactly 10 digits)
- Gender
- Age

## 3. Read-Only Booking Details
Once the profile is completed, the patient can proceed to the `/book` page.
The Full Name and Mobile Number fields on the appointment form have now been converted to **read-only**, locking in the validated data from the user's profile and preventing data discrepancies.

## Validation & Database Updates
- **Prisma Schema**: The `User` model now supports optional `name` and `mobile_number` at the database level, and now includes `gender` and `age` fields.
- **Turso Sync**: A live database migration was performed via the `migrate-user-turso.ts` script to seamlessly update the `User` table without losing existing patient data.
- **Google Sign-In**: The `verify-firebase` logic has been patched to cleanly insert `null` for unprovided details instead of random placeholder strings.

All changes have been successfully compiled and verified against the TypeScript compiler.
