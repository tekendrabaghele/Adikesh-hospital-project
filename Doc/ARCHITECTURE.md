---
Document: ARCHITECTURE.md
Version: 1.1.0
Status: Draft
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: Today
Review Status: Pending
Next Review Date: To be defined
---

# Architecture Documentation

## System Overview

Adikesh Multispeciality Hospital Management Platform is a web-based system built on Next.js (App Router), React, TypeScript, and Tailwind CSS. The architecture is multi-tenant ready to support future expansion to multiple hospitals without significant code changes.

## High-Level Architecture

- **Frontend**: Next.js App Router providing SSR, SSG, and client-side rendering.
- **Backend/API**: Next.js API Routes (Server Actions/Route Handlers) acting as the BFF (Backend for Frontend).
- **Authentication**: Custom OTP-based auth for Patients (via WhatsApp), and standard/OAuth for staff.
- **Multi-tenant Strategy**: Every core entity in the system will include a `hospital_id` to partition data logically.

## Module Breakdown

1. **Public Information Module**: Marketing pages, hospital info, gallery, services.
2. **Patient Portal Module**: OTP Login, appointment booking, report viewing/downloading.
3. **Staff Dashboard Module**: RBAC-protected internal operations.
4. **Appointment Management Module**: Scheduling, doctor availability, cancellations.
5. **Report Management Module**: Lab technicians uploading reports, linked to patient profiles.
6. **Core Administration Module**: User management, roles, hospital settings.

## Folder Responsibility

- `/src/app`: Next.js App Router pages, layouts, and route handlers.
- `/src/components`: Reusable UI components (buttons, modals, forms).
- `/src/features`: Domain-specific logic (e.g., `features/appointments`, `features/auth`).
- `/src/lib`: Core utilities, database clients, API wrappers.
- `/src/types`: Global TypeScript definitions.
- `/public`: Static assets, images, icons.

## Authentication & Authorization Flow

### Authentication Flow (WhatsApp OTP for Patients)
1. Patient enters mobile number on the login page.
2. System verifies number format and triggers WhatsApp API to send OTP.
3. Patient submits OTP.
4. System validates OTP. If valid, issues a secure HTTP-only JWT cookie.
5. Patient is redirected to the Patient Dashboard.

### Authorization Flow (RBAC)
1. Staff user logs in (credentials/SSO).
2. JWT payload includes user `role` and `hospital_id`.
3. Middleware intercepts protected routes (`/dashboard/*`).
4. Middleware validates JWT and checks if `role` has permission for the requested route.
5. Unauthorized access redirects to a 403/Forbidden page.

## Lifecycles

### Appointment Lifecycle
1. **Requested**: Patient requests a slot online or Receptionist books it.
2. **Confirmed**: Slot is locked and confirmed with the patient.
3. **Completed**: Consultation takes place; Doctor adds notes.
4. **Cancelled**: Either party cancels before the appointment time.
5. **No-Show**: Patient fails to attend.

### Report Lifecycle
1. **Prescribed**: Doctor orders a lab test.
2. **Sample Collected**: Lab Technician marks sample as collected.
3. **Processing**: Lab processes the test.
4. **Uploaded/Published**: Lab Technician uploads the final PDF report.
5. **Viewed/Downloaded**: Patient or Doctor accesses the report securely.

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
|---------|------|--------|---------|
| 1.0.0 | 2026-07-07 | Tekendra Baghele | Initial Draft |
| 1.1.0 | Today | Tekendra Baghele | Added architecture for Adikesh Multispeciality Hospital |
