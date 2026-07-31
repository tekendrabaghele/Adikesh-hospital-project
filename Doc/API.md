---
Document: API.md
Version: 3.2.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# API Documentation

## Overview

The API will be built using Next.js Route Handlers. It follows RESTful principles and is designed to serve both the public website and the authenticated dashboards. All endpoints inherently respect the multi-tenant architecture by resolving the target `hospital_id` either via public URL parameters or authenticated user claims.

## Authentication

- **Method:** Firebase session cookie (HTTP-only), set by `POST /api/auth/verify-firebase`.
- **Patient & Staff Login:** Firebase Email/Password via client SDK → ID token → verify-firebase.
- **Password Reset:** Firebase `sendPasswordResetEmail()` (client-side, no backend route needed).

## API Planning & Endpoints

### Public Endpoints (No Auth Required) — Planned / Future
- `GET /api/v1/hospitals/:id/info` - Fetch hospital details, gallery, and contact info.
- `GET /api/v1/hospitals/:id/services` - List available services.
- `GET /api/v1/hospitals/:id/departments` - List departments.
- `GET /api/v1/hospitals/:id/doctors` - List doctors and their profiles.
- `GET /api/v1/hospitals/:id/announcements` - Fetch latest announcements.

### Public Endpoints (No Auth Required) — ✅ Implemented
- `GET /api/search` — Performs an in-memory fuzzy search via Fuse.js over a server-cached catalog of Doctors, Departments, and Services.

### Authentication Endpoints — ✅ Implemented
- `POST /api/auth/register` — Creates a Prisma user record after Firebase registration. Body: `{ firebase_uid, email, name, mobile_number, role, hospital_id }`.
- `POST /api/auth/verify-firebase` — Verifies Firebase ID token, creates session cookie, sets `role` cookie. Body: `{ idToken, email }`.
- `POST /api/auth/logout` — Clears the `session` and `role` cookies.
- `GET /api/auth/me` — Fetches current session/user state for safe client-side hydration of static pages.

### Admin Endpoints — ✅ Implemented
- `GET /api/admin/users` — List all users (requires ADMIN role).
- `POST /api/admin/users` — Create a new staff member via Firebase Admin SDK + Prisma.
- `GET /admin/doctors/actions.server.ts` — Server Actions for full CRUD of `DoctorProfile` records with rich Yashoda-style portfolios. Triggers the background **Groq AI (Llama-3.3-70b-versatile)** for offline text expansion.
- `GET /admin/patients/actions.server.ts` — Server Actions for lazy-loading massive hierarchical patient data (Drilldown by doctor/date).

### Internal System Endpoints — ✅ Implemented
- `POST /api/revalidate` — Internally called by background workers to safely invalidate the Next.js App Router cache across the site after background AI tasks complete.

### Patient Endpoints (Requires Patient Role) — Planned / Future
- `GET /api/v1/patient/appointments` - List patient's appointments.
- `POST /api/v1/patient/appointments` - Book a new appointment.
- `GET /api/v1/patient/reports` - List available lab/medical reports.
- `GET /api/v1/patient/reports/:id/download` - Generate secure signed URL for report download.

### Staff Endpoints (Requires Staff Roles)
- `GET /api/v1/staff/appointments` - View hospital-wide appointments (Receptionist/Admin).
- `PUT /api/v1/staff/appointments/:id/status` - Update appointment status (Receptionist/Doctor).
- `POST /api/v1/staff/reports` - Upload a patient report (Lab Technician).
- `GET /api/v1/staff/patients` - List registered patients (Receptionist/Doctor).

## Related Documents

- [README.md](./README.md)
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
- [REQUIREMENTS.md](./REQUIREMENTS.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DATABASE.md](./DATABASE.md)
- [API.md](./API.md)
- [UI_UX.md](./UI_UX.md)
- [TESTING.md](./TESTING.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [DECISIONS.md](./DECISIONS.md)
- [CHANGELOG.md](./CHANGELOG.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------|
| 1.0.0 | 2026-07-07 | Tekendra Baghele | Initial Draft |
| 1.1.0 | 2026-07-08 | AIOS | Added API planning for Adikesh Multispeciality Hospital |
| 2.0.0 | 2026-07-09 | AIOS | Replaced stale OTP/JWT auth endpoints with current Firebase routes |
| 2.1.0 | 2026-07-17 | AIOS | Added Admin endpoints. Marked implemented vs planned endpoints. Updated Last Updated. |
| 2.2.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Added `/api/search` and `/api/auth/me`. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Replaced Google Gemini with Groq (Llama-3.3-70b-versatile). Added `/api/revalidate`. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
