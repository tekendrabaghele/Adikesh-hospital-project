# Phase 1 Gap Resolution — Ponytail Ultra

Close all 4 remaining Phase 1 gaps. No new deps, no new abstractions — every fix reuses existing patterns (Prisma, ClientForm, Server Actions, existing page structure).

---

## Gaps Being Closed

| # | Gap | Ponytail Solution |
|---|---|---|
| 1 | Patient Profile | Reuse `ClientForm` + Prisma `update` on `app/patient/profile`. |
| 2 | Revenue Widget | Change label to "Appointments Today" and show live count. Real billing is Phase 2. |
| 3 | Doctor Search | Add client-side `.filter()` on `app/doctor/dashboard` appointment list. No new API. |
| 4 | Announcements | Reuse `ClientForm` + Prisma CRUD on `app/admin/announcements`. |

## Proposed Changes

### Patient Profile
- [NEW] `app/patient/profile/page.tsx`
- [NEW] `app/patient/profile/actions.ts`
- [MODIFY] `app/patient/dashboard/page.tsx` (Add link)

### Admin Updates
- [MODIFY] `app/admin/dashboard/page.tsx` (Update widget)
- [NEW] `app/admin/announcements/page.tsx`
- [NEW] `app/admin/announcements/actions.ts`

### Doctor Search
- [MODIFY] `app/doctor/dashboard/page.tsx` (Extract list to Client Component with search)
- [NEW] `app/doctor/dashboard/AppointmentList.tsx`
