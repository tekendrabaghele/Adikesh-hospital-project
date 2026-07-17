---
Document: CHANGELOG.md
Version: 2.0.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-09
Review Status: Reviewed
Next Review Date: To be defined
---

# Changelog

## Overview

All notable changes to this project are documented in this file following [Keep a Changelog](https://keepachangelog.com) format.

---

## [0.4.0] — 2026-07-15

### Added
- **Admin User Management:**
  - `CreateStaffForm.tsx`: Ultra-light inline Client Component for Admin to register staff.
  - `/api/admin/users/route.ts`: Secure API route using Firebase Admin SDK to provision Doctor/Receptionist/Lab Tech accounts and sync with Prisma.
  - Admin Dashboard UI updated to display a real-time list of all staff members.
- Dynamic RBAC Navigation: Header dynamically shows "Dashboard" vs "Portal Login" based on session state (`Header.tsx`).
- Prisma integrated into Dashboards: Patient, Doctor, and Admin dashboards now fetch live database stats instead of static placeholders.

### Changed
- RBAC Middleware (`middleware.ts`): Re-aligned database roles (ADMIN, DOCTOR, PATIENT, RECEPTIONIST, LAB_TECH) with route protection arrays.
- `verify-firebase` API: Updated redirect map to match the new role enums.

### Removed
- `features/auth/hooks/useAuth.ts`: Dead client-side auth context removed to fix build.
- `types/auth.ts`: Removed dead JWT typescript definitions.
- `app/dashboard/page.tsx`: Removed redundant fallback route (middleware handles `/dashboard` redirects natively).
- `test-create.js`, `test-otp.js`: Removed root clutter test scripts.
- `zod`: Uninstalled unused dependency to reduce bloat (Ponytail Audit).

---

## [0.3.1] — 2026-07-09

### Changed
- `scripts/ai_sync.js` shrunk: removed unbounded `.system_generated` brain directory copy. Now only saves git logs and ensures session subdirs exist.

### Removed
- `scripts/append_prompts.js` — one-shot traceability recovery script, no reuse value.
- `scripts/install_ponytail.js` — one-shot migration, already complete.
- `scripts/ponytail_cleanup.js` — one-shot archive-and-delete script, already complete.
- All three backed up to `D:\projects\Archives\backup\scripts_cleanup_2026-07-09\`.

---

## [0.3.0] — 2026-07-09

### Added
- Firebase Email/Password authentication (`app/register/page.tsx`, `app/login/page.tsx`).
- Password reset page (`app/reset-password/page.tsx`).
- Firebase Admin SDK session cookie endpoint (`app/api/auth/verify-firebase/route.ts`).
- Patient registration backend route (`app/api/auth/register/route.ts`).
- Prisma `firebase_uid` field added to User model and schema migrated via `db push`.
- Ponytail skills installed into `.agents/skills/`.

### Changed
- `middleware.ts` simplified from async JWT decode to synchronous `session` cookie check.
- `app/layout.tsx` — removed dead `AuthProvider` wrapper.
- `Doc/ARCHITECTURE.md` — updated to v2.0.0 to reflect Firebase-first architecture.
- `Doc/DECISIONS.md` — filled in ADR-001 through ADR-004.

### Removed
- `features/auth/repositories/` — dead mock DI layer.
- `features/auth/services/` — dead AuthService using mock repos.
- `features/auth/validations/` — Zod schemas for deleted service.
- `features/auth/components/AuthProvider.tsx` — YAGNI client context.
- `app/api/auth/login/`, `refresh/`, `otp/`, `verify-otp/`, `request-otp/` — 5 dead routes.
- `utils/auth/jwt.ts`, `session.ts`, `hash.ts`, `otp.ts`, `cookies.ts`, `rate-limit.ts` — dead helpers.
- npm packages: `jose`, `bcrypt`, `@types/bcrypt`.
- All removed files archived at `D:\projects\Archives\01_client_ponytail_cleanup_2026-07-09\`.

---

## [0.2.0] — 2026-07-08

### Added
- Next.js 14 project scaffolded inside `Source/`.
- Prisma schema with hospital management models (User, Patient, Doctor, Appointment, Report, OtpCode).
- Initial `dev.db` via `prisma db push`.
- Landing page (`app/page.tsx`) with full public-facing UI.
- Header, Footer, ThemeToggle components.
- Firebase client and Admin SDK configured in `.env` and `lib/firebase/`.
- `next-themes` dark/light mode support.
- `AIOS` session history structure under `ai/history/`.

---

## Related Documents

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DECISIONS.md](./DECISIONS.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 2.0.0 | 2026-07-09 | AIOS | Filled all changelog entries for sessions 003-004 |
