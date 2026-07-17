# Patient Passwordless OTP Authentication

The goal is to completely remove the password requirement for Patients. Instead, they will access their reports using a simple Email OTP (One-Time Password) flow. Staff members (Doctors, Receptionists, Admins) will continue to use the secure password-based login.

## User Review Required

> [!IMPORTANT]
> **Email Delivery**: We currently do not have a third-party email service (like SendGrid or AWS SES) configured in the project to actually send real emails. 
> For now, the system will generate the OTP and print it to the server console so we can test the flow. Does that sound good, or do you have SMTP credentials ready that you want me to integrate immediately?

## Proposed Changes

---

### 1. Database Schema

#### [MODIFY] `prisma/schema.prisma`
- Update the existing `OtpCode` model to replace the `mobile` field with an `identifier` field so it can securely store Email addresses.

### 2. Authentication Logic

#### [MODIFY] `lib/auth/server-user.ts`
- Update the `getServerUser()` function to support dual authentication methods:
  - Check for a Firebase `session` cookie (for Staff).
  - Check for a new `patient_session` JWT cookie (for Patients). 
- Use the `jose` library (which is already installed) to sign and verify the custom JWTs for patients.

### 3. Patient OTP Portal

#### [NEW] `app/patient-portal/page.tsx`
- Create the public interface where patients enter their Email Address to request an OTP, and then enter the 6-digit code to verify.

#### [NEW] `app/patient-portal/actions.ts`
- Create `sendOtpAction`: Generates a random 6-digit OTP, saves it to the `OtpCode` table with a 10-minute expiration, and simulates sending an email.
- Create `verifyOtpAction`: Validates the entered OTP against the database. If correct, it generates a secure JWT, sets it as an HTTP-only cookie, and redirects the patient to `/patient/reports`.

### 4. Navigation & Cleanup

#### [MODIFY] `components/layout/Header.tsx`
- Change the existing "Portal Login" button to say "Staff Login" (pointing to `/login`).
- Add a new "View My Reports" button for public users (pointing to the new `/patient-portal`).

#### [MODIFY] `app/login/page.tsx`
- Remove the "Patient" option from the Staff login screen to prevent confusion, directing them to the new portal if they accidentally land there.

## Verification Plan

### Manual Verification
1. Open the homepage in an Incognito window.
2. Click "View My Reports".
3. Enter an existing patient's email address and click "Send OTP".
4. Check the server console for the generated 6-digit code.
5. Enter the code in the UI.
6. Verify that the system instantly authenticates you and displays the Patient Reports dashboard without ever asking for a password.
