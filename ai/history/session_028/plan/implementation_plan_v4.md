# Implementation Plan: Session 028

## Summary

This session addressed four distinct workstreams:
1. Fixing appointment visibility bugs
2. Building a Walk-In Patient Registration flow
3. Auditing and fixing incomplete patient edit forms
4. Porting the entire UI/UX design from the `adikesh_new` reference project into our Next.js app

---

## Plan 1: Appointment Visibility Fix

**Problem**: Booked appointments were not visible in Doctor and Receptionist portals.

**Root Cause**: Default date filter was `endOfDay(today)` — appointments for tomorrow or next week were hidden.

**Solution**:
- Change filter in `doctor/dashboard/page.tsx`: `endOfDay → addDays(today, 30)`
- Change filter in `receptionist/dashboard/page.tsx`: same range expansion
- Rename heading: "Today's Queue" → "Upcoming Appointments"
- Fix hydration mismatch from `toLocaleTimeString([])` by locking locale to `'en-US'`

---

## Plan 2: Walk-In Patient Registration Flow

**Problem**: Walk-In booking created bare minimum records, blocking reports/lab/billing management.

**Solution**: New `WalkInBookingForm.tsx` component with:
- Search field (name / mobile / email)
- Live dropdown with `Select` button per result
- Auto-fill if found → or → full profile collection if new
- Single server action: `createWalkInAppointment` that creates User if absent, then Appointment

**Data Fields Required**: Name, Mobile, Email, Gender, Age, Doctor, Date, Time

---

## Plan 3: Patient Edit Forms Audit

**Affected Forms**:
| Form | Previous State | Required Fix |
|---|---|---|
| Admin Patient List | Name + Mobile only | Add Email, Gender, Age |
| Patient Profile Settings | Name + Mobile only | Add Gender, Age (Email read-only) |
| Onboarding Profile | Name, Mobile, Gender, Age | Add optional Email |

**Backend Updates**: `updatePatient` and `updateProfile` server actions to accept and persist all 5 fields.

---

## Plan 4: UI/UX Port from adikesh_new

**Source Project**: `/Users/tekendrabaghele/test project/adikesh_new`
**Architecture**: SPA (Single Page App using `activeTab` state + modals)
**Target**: Next.js App Router with `<Link>` navigation

**Porting Rules**:
1. Do NOT change the technology stack (Next.js, Prisma, Firebase, Tailwind).
2. Replace ALL `setActiveTab(...)` with `<Link href="...">`.
3. Replace ALL `onOpenBooking()` with `<Link href="/book">`.
4. Dynamic data (doctors) must come from Prisma, NOT hardcoded arrays.
5. Static data (departments, packages, FAQs) may use `hospitalData.ts` constants until Prisma tables exist.

**Files in Scope for Phase 1 (this session)**:
- `Header.tsx`
- `Footer.tsx`
- `Logo.tsx`
- `HomeView.tsx` → `page.tsx`

**Files Deferred to Next Session**:
- `DoctorsView.tsx` → `/doctors/page.tsx`
- `DepartmentsView.tsx` → `/departments/page.tsx`
- `LabTestsView.tsx` → `/lab-tests/page.tsx`
- `HealthPackagesView.tsx` → `/packages/page.tsx`
- `PatientPortal.tsx` → `/patient-portal/page.tsx`

---

## Verification Plan

| Area | Verified | Notes |
|---|---|---|
| Appointments visible after booking | ✅ | 30-day window |
| Walk-In booking creates full patient | ✅ | Search + fallback |
| Patient edit forms have 5 fields | ✅ | All 3 forms updated |
| Landing Page matches adikesh_new | ✅ | Header, Footer, HomeView |
| Doctors section loads from DB | ✅ | Prisma query retained |
| No runtime errors | ✅ | User import bug fixed |
