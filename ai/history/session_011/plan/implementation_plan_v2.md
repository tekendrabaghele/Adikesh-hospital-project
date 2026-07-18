# Fix Plan — Hard Gaps Resolution (Ponytail Ultra)

5 real bugs/gaps found by cross-referencing `FEATURES.md`, `REQUIREMENTS.md`, and actual source. Zero new deps. All fixes reuse existing patterns.

---

## Fix 1 — `/doctors` page: Live DB data instead of hardcoded array

**Problem:** `app/doctors/page.tsx` has 6 fake hardcoded doctors. Real doctors are in the DB.

### [MODIFY] `app/doctors/page.tsx`
- Convert to async Server Component.
- Replace `const DOCTORS = [...]` with `prisma.user.findMany({ where: { role: 'DOCTOR', status: 'ACTIVE' } })`.
- "Book Appointment" links to `/book` (real booking form already works).
- Drop the emoji icon, use initials avatar instead (no image deps needed).

**Diff size:** ~20 lines net change. One file only.

---

## Fix 2 — Public `/announcements` page

**Problem:** Admin can post announcements but there is no public page to display them. `FEATURES.md #1` lists it as **Must Have**.

### [NEW] `app/announcements/page.tsx`
- Simple public Server Component. No auth required.
- `prisma.announcement.findMany({ orderBy: { published_date: 'desc' } })`.
- List with title, date, content. Same card layout as the rest of the public site.

### [MODIFY] `app/page.tsx` (Landing page)
- Add an "Announcements" link to the public nav / landing page section.

**Diff size:** 1 new file (~40 lines), 1 small nav change.

---

## Fix 3 — Patient: Cancel their own appointment

**Problem:** `REQUIREMENTS.md FR-3` requires patients to be able to cancel. Dashboard shows appointments but has no cancel button.

### [NEW] `app/patient/dashboard/actions.ts`
- `cancelAppointment(formData)` Server Action.
- Validates `patient_id === user.id` before updating (ownership check).
- `prisma.appointment.update({ where: { id }, data: { status: 'CANCELLED' } })`.
- `revalidatePath('/patient/dashboard')`.

### [MODIFY] `app/patient/dashboard/page.tsx`
- Add a `ClientForm` with "Cancel" button inside each appointment `<li>`.
- Only show Cancel for status `REQUESTED` or `CONFIRMED` (not `COMPLETED`/`CANCELLED`).

**Diff size:** 1 new file (~25 lines), ~10 line change to dashboard.

---

## Fix 4 — `/book` page: Require auth for logged-in patients

**Problem:** `app/book/page.tsx` never calls `getServerUser()`. Anyone on the internet can post a booking using any name/email. Combined with the upsert logic in `actions.ts` this can silently create or overwrite patient accounts.

> **Ponytail ultra note:** The current design intentionally allows walk-in / anonymous booking (the success message even says "register an account..."). This is a deliberate design decision, not a bug in the traditional sense. However, it creates a data integrity risk (anyone can spam fake bookings).
>
> **Minimum fix:** Add server-side rate limiting on the `bookAppointment` action. `lib/security.mjs` already has `takeRateLimit()` — use it. No auth wall needed (keep walk-ins working), just block spam.

### [MODIFY] `app/book/actions.ts`
- Add `takeRateLimit('book', 5, 60_000)` at the top of `bookAppointment()` — max 5 bookings per minute before throwing.
- Already imported: `lib/security.mjs` is already in the import chain.

**Diff size:** 2 lines. One file only.

---

## Fix 5 — `/doctors` "Book" links use wrong index instead of DB ID

**Problem:** `app/doctors/page.tsx` links to `/book?doctor=0`, `/book?doctor=1` etc. These are array indices, not real DB IDs. The `/book` form ignores the query param anyway so clicking "Book" from the doctors page pre-selects nothing.

**This is fixed automatically by Fix 1** — once `/doctors` fetches from the DB, we pass the real `doctor.id` in the link and the `BookForm` can use it to pre-select the doctor dropdown.

### [MODIFY] `app/book/BookForm.tsx`
- Accept optional `defaultDoctorId?: string` prop.
- Set `useState(defaultDoctorId ?? '')` for the doctor select.

### [MODIFY] `app/book/page.tsx`
- Read `searchParams.doctor` and pass as `defaultDoctorId` to `<BookForm>`.

**Diff size:** ~5 lines across 2 files.

---

## Summary Table

| Fix | Files Changed | New Files | Effort |
|---|---|---|---|
| 1. Live doctors page | `app/doctors/page.tsx` | 0 | Tiny |
| 2. Public announcements | `app/announcements/page.tsx`, `app/page.tsx` | 1 | Small |
| 3. Patient cancel appointment | `app/patient/dashboard/page.tsx`, `app/patient/dashboard/actions.ts` | 1 | Small |
| 4. Book rate limiting | `app/book/actions.ts` | 0 | Tiny (2 lines) |
| 5. Doctor link pre-select | `app/book/page.tsx`, `app/book/BookForm.tsx` | 0 | Tiny |

**Total: 2 new files, 5 modified files. Zero new dependencies.**

---

## Verification Plan

- `npm run build` — zero TS errors.
- Manual: `/doctors` shows real DB doctors.
- Manual: `/announcements` shows real DB announcements.
- Manual: Patient dashboard Cancel button updates status.
- Manual: Clicking "Book" from a doctor's card pre-selects that doctor in the form.

---

## What's NOT in this plan (and why)

| Skipped | Reason |
|---|---|
| Appointment reschedule | Medium complexity (needs a new date/slot picker flow). Phase 2. |
| In-App notifications (bell icon) | No `Notification` model in DB schema. Phase 2. |
| Auth wall on `/book` | Intentional anonymous booking design. Rate limiting is the correct fix. |
