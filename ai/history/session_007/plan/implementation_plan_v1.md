# Role Alignment and Dashboard Real Data Integration

Currently, there is a mismatch between the roles defined in the Prisma schema (`RECEPTIONIST`, `LAB_TECH`) and the routing configuration in `middleware.ts` which uses a generic `STAFF` role. Furthermore, the existing dashboards (`/patient/dashboard`, `/doctor/dashboard`, `/admin/dashboard`) are static placeholders. This plan will align the roles across the application and connect the dashboards to live database queries.

## User Review Required

> [!WARNING]
> We are standardizing the role names exactly as they are in the Prisma schema: `PATIENT`, `DOCTOR`, `ADMIN`, `RECEPTIONIST`, and `LAB_TECH`. The generic `STAFF` role will be removed. Does this alignment look correct to you?

## Open Questions

> [!NOTE]
> Currently, there is no UI to book appointments. Should we also include a basic "Book Appointment" page in this phase so that the Patient and Doctor dashboards have actual data to display? (We can stick to just data fetching first per the "ponytail/lazy" rule, but manual testing will require some data).

## Proposed Changes

---

### Routing & Middleware

Aligning the application's role-based routing with the Prisma schema.

#### [MODIFY] [middleware.ts](file:///Users/tekendrabaghele/Downloads/01_client/Source/middleware.ts)
- Replace `STAFF` with `RECEPTIONIST` and `LAB_TECH` in `roleRoutes`.
- Update the allowed paths to `/receptionist` and `/lab` respectively.

#### [MODIFY] [route.ts](file:///Users/tekendrabaghele/Downloads/01_client/Source/app/api/auth/verify-firebase/route.ts)
- Update the `redirectMap` to use the correct Prisma roles and point them to their specific dashboard routes.

---

### Dashboards

Connecting the static UI placeholders to Prisma database queries.

#### [MODIFY] [page.tsx](file:///Users/tekendrabaghele/Downloads/01_client/Source/app/patient/dashboard/page.tsx)
- Use Prisma to fetch `upcoming appointments` and `recent reports` where `patient_id` matches the logged-in user.
- Render the data dynamically instead of showing static "no upcoming appointments" text.

#### [MODIFY] [page.tsx](file:///Users/tekendrabaghele/Downloads/01_client/Source/app/doctor/dashboard/page.tsx)
- Use Prisma to fetch today's appointments where `doctor_id` matches the logged-in user.
- Render the data dynamically.

#### [MODIFY] [page.tsx](file:///Users/tekendrabaghele/Downloads/01_client/Source/app/admin/dashboard/page.tsx)
- Use Prisma to fetch aggregate counts (`prisma.user.count` for patients/doctors) to display real system statistics.

#### [NEW] [page.tsx](file:///Users/tekendrabaghele/Downloads/01_client/Source/app/receptionist/dashboard/page.tsx)
- Create a basic scaffold for the Receptionist dashboard.

## Verification Plan

### Manual Verification
- Log in as an Admin and verify the statistics match the database.
- (If data exists) Log in as a Patient and verify appointments are visible.
- Check that the `STAFF` redirect no longer exists and `RECEPTIONIST` routes correctly.
