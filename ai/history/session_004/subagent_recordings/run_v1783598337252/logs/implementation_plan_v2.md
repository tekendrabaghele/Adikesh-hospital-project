# Phase 3: Universal Authentication & Dashboards

## Goal Description
The architectural strategy has been updated. Since there is currently no production SMS API available to send real OTPs to patients, we will pivot to a **Password-Based Authentication System** for ALL user roles (Patients, Doctors, Receptionists, and Admins). Additionally, we will implement a "Forgot Password" reset flow as requested.

## User Review Required
> [!IMPORTANT]
> - Since we are moving to a password-based system for everyone, patients will now need to create a password during registration (or the admin will assign them a temporary one). Do you approve adding a `password_hash` field to the database?
> - For the Password Reset flow without an SMS/Email API, the system will generate a secure Reset Token and simulate sending it by printing it to the server console (just like we did for the mock OTP). You can copy the token from the terminal to test the reset flow. Is this acceptable for the current development phase?
> - I will pre-seed a "Super Admin" account so you can immediately log in and start testing.

## Proposed Changes

### 1. Database Schema Updates
#### [MODIFY] `Source/prisma/schema.prisma`
- Add `password_hash String?` to the `User` model.
- Add `ResetToken` model to track password reset requests and expirations.

### 2. Universal Authentication API
#### [NEW] `Source/app/api/auth/login/route.ts`
- Create a unified endpoint to verify Mobile Number (or Email) & Password using `bcrypt`.
- Issue secure HTTP-only JWT sessions with Role claims.
#### [NEW] `Source/app/api/auth/reset-password/route.ts`
- Endpoint to request a password reset token (mocked to console) and a second endpoint to submit the new password with the token.

### 3. Login & Reset Interfaces
#### [MODIFY] `Source/app/login/page.tsx`
- Refactor the Patient OTP login page into a Universal Credential Login page (Mobile Number + Password).
#### [NEW] `Source/app/forgot-password/page.tsx`
- UI for requesting a password reset token and entering the new password.

### 4. Dashboard Scaffolding & RBAC Middleware
#### [MODIFY] `Source/middleware.ts`
- Strictly protect `/admin`, `/doctor`, `/staff`, and `/patient` routes based on JWT role claims.
#### [NEW] Dashboards
- Scaffold `/admin/dashboard`, `/doctor/dashboard`, `/staff/dashboard`, and update `/patient/dashboard`.

## Verification Plan
### Automated Tests
- Run `npm run build` to ensure type safety.
### Manual Verification
- Register a patient with a password.
- Log in using Mobile Number + Password.
- Test the Forgot Password flow by generating a token and resetting the password.
