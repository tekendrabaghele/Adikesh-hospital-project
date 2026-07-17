# Phase 3: Internal Authentication & Dashboards

## Goal Description
Following the successful implementation of the Patient Portal (OTP Authentication) and database configuration in Phase 2, the next logical step is to implement the secure access layer for hospital staff. This includes the credential-based login system for Doctors, Receptionists, and Administrators, followed by scaffolding their respective dashboard portals.

## Status of Previous Modules
- ✅ Next.js 15 routing, Tailwind configuration, and Shadcn UI library are stable.
- ✅ Prisma SQLite database schema is intact and synced.
- ✅ Patient OTP API is working.
- 🔧 Fixed a minor bug during the linting and build process (`PrismaLibSQL` casing and Next 15 ESLint config conflict). The project now builds successfully.

## User Review Required
> [!IMPORTANT]
> - Do you approve of proceeding with **Phase 3: Staff/Doctor/Admin Authentication & Portals**?
> - For internal authentication, I will implement a standard Email/Password credential login flow using bcrypt for password hashing and JWT for session management. Does this align with your security requirements?

## Open Questions
- Do we need a "Forgot Password" flow for staff immediately, or can the Admin manually reset passwords for now?
- Would you like the Admin dashboard to have a pre-seeded "Super Admin" account generated automatically?

## Proposed Changes

### 1. Internal Authentication API
#### [NEW] `Source/app/api/auth/staff-login/route.ts`
- Create endpoint to verify Email & Password using bcrypt.
- Issue secure HTTP-only JWT session with Role claims (e.g., `role: 'DOCTOR'`).

### 2. Login Interfaces
#### [NEW] `Source/app/staff/login/page.tsx`
- Dedicated login page for hospital staff.
- Form validation using `zod` and `react-hook-form`.

### 3. Dashboard Scaffolding & RBAC Middleware
#### [MODIFY] `Source/middleware.ts`
- Update middleware to strictly protect `/admin`, `/doctor`, and `/staff` routes based on JWT role claims.
#### [NEW] `Source/app/admin/dashboard/page.tsx`
- Scaffold the Admin statistics and management dashboard.
#### [NEW] `Source/app/doctor/dashboard/page.tsx`
- Scaffold the Doctor schedule and patient history dashboard.
#### [NEW] `Source/app/staff/dashboard/page.tsx`
- Scaffold the Reception/Staff queue management dashboard.

## Verification Plan
### Automated Tests
- Run `npm run lint` and `npm run build` to ensure all routes compile without errors.
### Manual Verification
- Seed a dummy doctor and admin account into the SQLite database.
- Attempt to log in through `/staff/login`.
- Verify the middleware redirects a Doctor away from `/admin` to enforce RBAC.
