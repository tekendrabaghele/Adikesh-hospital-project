# Goal: Build Role-Based Dashboards (Ponytail Edition)

The previous ponytail audit deleted `utils/session.ts` which broke the existing placeholder `app/dashboard/page.tsx`. Now that auth is consolidated onto Firebase Session Cookies, we need to implement the actual role-based dashboards (`/patient`, `/doctor`, `/admin`) as defined in `USER_FLOWS.md`.

## Open Questions
- Do you want all three dashboards built out fully right now, or just the scaffolding so we can focus on the Patient Appointment Booking flow next? (Ponytail recommends minimal scaffolding for Admin/Doctor until their specific workflows are ready to be built).

## Proposed Changes

### `lib/auth/server-user.ts`
[NEW] Create a tiny helper to extract the authenticated Prisma user from the Firebase session cookie. This prevents duplicating the `verifySessionCookie` + Prisma lookup in every server component.

### `app/dashboard/page.tsx`
[MODIFY] Fix the broken import. Turn this into a generic router that reads the `role` cookie and redirects the user to `/patient/dashboard`, `/doctor/dashboard`, or `/admin/dashboard` as a fallback.

### `app/patient/dashboard/page.tsx`
[NEW] Build the Patient Dashboard.
- Read user via `server-user.ts`.
- Display "Upcoming Appointments" and "Medical Reports" UI scaffolding.

### `app/doctor/dashboard/page.tsx`
[NEW] Build the Doctor Dashboard.
- Display "Today's Patients" list.

### `app/admin/dashboard/page.tsx`
[NEW] Build the Admin Dashboard.
- Display global analytics placeholders.

## Ponytail Shortcuts Taken (YAGNI)
- **No Client-Side Data Fetching**: All dashboards will be React Server Components (RSC). We fetch the data on the server and render. No `useEffect`, no `useState`, no loading spinners needed.
- **No Complex Layouts Yet**: We will reuse the existing global layout. If they need a custom sidebar later, we will add an `(authenticated)` route group layout. For now, YAGNI.

## Verification Plan
1. Start dev server.
2. Log in with the patient account we created earlier.
3. Verify successful redirection to `/patient/dashboard`.
4. Verify the dashboard renders without 500 errors and correctly greets the patient by name.
