# Fix Hardcoded UI & Implement Dynamic Data

- `[x]` 1. **Schema & Database Updates**
  - [x] Add `is_leadership Boolean @default(false)` to `DoctorProfile` in `prisma/schema.prisma`
  - [x] Generate Prisma migration and apply it to Turso DB

- `[x]` 2. **Admin Doctor Management**
  - [x] Update `Source/app/admin/doctors/DoctorForm.tsx` to include an `is_leadership` toggle/checkbox
  - [x] Update `Source/app/admin/doctors/actions.server.ts` to save the `is_leadership` field

- `[x]` 3. **Global Navigation (Header & Footer)**
  - [x] Refactor `Header.tsx` to fetch `departments` and dynamically generate the dropdown
  - [x] Refactor `Footer.tsx` to be `async` and map over `departments`
  - [x] Update all department links to point to `/departments` instead of hardcoded 404 paths

- `[ ]` 4. **Public Pages (Home & About)**
  - [ ] Update `page.tsx` (Home) to map over `departments` for the Centers of Excellence cards and Hero badges
  - [ ] Update `about/page.tsx` (About) to fetch doctors where `doctor_profile.is_leadership` is true and display them dynamically

- `[ ]` 5. **Verification**
  - [ ] Test the Admin UI to flag a doctor as Leadership
  - [ ] Verify the Home Page, About Page, Header, and Footer render correctly with DB data
