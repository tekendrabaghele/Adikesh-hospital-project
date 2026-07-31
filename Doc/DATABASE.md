---
Document: DATABASE.md
Version: 3.2.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# Database Documentation

## Overview

The database design ensures scalability by implementing a multi-tenant architecture from day one. Every major table includes a `hospital_id` foreign key to allow data partitioning when multiple hospitals are onboarded.

## Entity Planning

### Core Entities

1. **Hospitals**
   - `id`, `name`, `location`, `contact_details`, `created_at`
   - Defines the tenant.

2. **Users**
   - `id`, `firebase_uid`, `hospital_id`, `name`, `mobile_number`, `email`, `role`, `status`
   - Unified table for Patients, Doctors, Admin, Receptionists, and Lab Techs. `role` defines permissions. `firebase_uid` links to Firebase Auth identity (added session_003).

3. **DoctorProfiles**
   - `id`, `user_id`, `specialty`, `qualifications`, `experience_years`, `bio`, `rich_portfolio_data` (JSON)
   - 1-to-1 extension of `Users` table specifically for storing the rich portfolio details (awards, publications, education) used in the Yashoda-style doctor profiles.

4. **Departments**
   - `id`, `hospital_id`, `name`, `description`
   - e.g., Cardiology, Neurology.

4. **Services**
   - `id`, `hospital_id`, `name`, `description`, `price`
   - Available treatments or tests.

5. **Appointments**
   - `id`, `hospital_id`, `patient_id` (User), `doctor_id` (User), `appointment_date`, `status` (Requested, Confirmed, Completed, Cancelled)
   - Tracks scheduling.

6. **Reports**
   - `id`, `hospital_id`, `patient_id` (User), `uploaded_by` (User - Lab Tech), `file_url`, `report_type`, `created_at`
   - Stores references to securely uploaded medical reports.

7. **Announcements**
   - `id`, `hospital_id`, `title`, `content`, `published_date`
   - Public notices displayed on the website.

8. **LabTestProfiles**
   - `id`, `hospital_id`, `name`, `code`, `category`, `essential_features`, `price`, `turnaround_time`, `is_active`
   - Catalog of lab test types offered by the hospital/lab, managed by Lab Technicians and Owners.

## Schema Design Strategy

- **Foreign Keys**: Enforced on `hospital_id` across all transactional tables.
- **Indexes**: Composite indexes on `(hospital_id, id)` and `(hospital_id, mobile_number)` to optimize tenant-specific queries.
- **Soft Deletes**: Use `deleted_at` timestamps instead of hard deletions for auditing purposes.
- **Caching**: Heavy read queries on the public marketing catalog (e.g., Doctors, Departments, Services) are wrapped in Next.js `unstable_cache`. This completely mitigates N+1 reads and shields the Turso cloud database from public search traffic.

## Migrations

- **Tooling:** Prisma ORM with `@prisma/adapter-libsql`.
- **Local Dev:** `npx prisma db push` against `file:./dev.db` (SQLite via Turso/libSQL adapter).
- **Production:** `npx prisma db push` targeting Turso cloud (`libsql://...turso.io`) using `DATABASE_URL` and `DATABASE_AUTH_TOKEN` env vars.
- **No migration files needed:** `db push` is used in both environments for schema-forward development.

## Backup Strategy

To be defined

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
| 1.1.0 | 2026-07-08 | Tekendra Baghele | Added entity planning for Adikesh Multispeciality Hospital |
| 2.0.0 | 2026-07-17 | AIOS | Added firebase_uid to Users, documented Turso cloud DB + Prisma db push migration strategy |
| 2.1.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Added note about SSG caching strategy to protect DB from search traffic load. |
| 2.9.0 | 2026-07-21 | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish (HideOnAdmin), and comprehensive Doctor Management (Rich Portfolio). |
| 3.0.0 | 2026-07-26 | AIOS | **Session 021 Updates**: Added LabTestProfiles entity for lab test catalog management and exact patient selection support in report uploads. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
