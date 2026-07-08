---
Document: REQUIREMENTS.md
Version: 1.1.0
Status: Draft
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: Today
Review Status: Pending
Next Review Date: To be defined
---

# Project Requirements

## Overview

Adikesh Multispeciality Hospital Management Platform. A scalable system designed initially for a single hospital, with the architectural foundation to support multi-tenant (multiple hospitals) operations in the future.

## Functional Requirements

### Public Access (No Authentication)
- View hospital information and announcements
- Browse services and departments
- View doctor and staff profiles
- View gallery, location, and contact details

### Authenticated Access
- **Patient Dashboard**: Manage appointments, view and download lab/medical reports.
- **Internal Staff Dashboard**: Role-based access for operations, appointments, and report management.

## Non-Functional Requirements

- **Scalability**: Architecture must support multi-hospital scaling without major code rewrites (multi-tenant ready).
- **Security**: Secure authentication via WhatsApp OTP for patients. Role-based Access Control (RBAC) for staff.
- **Performance**: High-performance web experience using Next.js App Router and server-side rendering where applicable.

## User Roles

- **Public Visitor**: Unauthenticated user browsing hospital details.
- **Patient**: Authenticated via WhatsApp OTP. Can book appointments and access personal reports.
- **Doctor**: Manages own appointments, patient consultations, and medical notes.
- **Receptionist**: Manages hospital-wide appointments, patient registration, and inquiries.
- **Lab Technician**: Uploads and manages patient medical reports.
- **Admin**: Full system access, manages staff roles, hospital configurations, and multi-tenant setup (future).

## Acceptance Criteria

- Public visitors can access all informational pages without login prompts.
- Patients can successfully authenticate using a WhatsApp mobile number and OTP.
- Staff members can access their respective dashboards restricted by their assigned roles.
- Database and API design must include a `hospital_id` or equivalent tenant identifier to ensure future scalability.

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
| 1.1.0 | Today | Tekendra Baghele | Added requirements for Adikesh Multispeciality Hospital |
