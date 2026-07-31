# Tasks — Lab Technician Dashboard Upgrade

- [x] 1. Database & Documentation Layer
  - [x] Update `Source/prisma/schema.prisma` with `LabTestProfile` model and Hospital relation
  - [x] Update `Source/schema.sql` with raw SQL table definition
  - [x] Update `Doc/DATABASE.md` with new entity documentation
  - [x] Run `npx prisma db push` to synchronize local database and generate Prisma client
- [x] 2. Backend Server Actions Layer
  - [x] Update `Source/app/lab/dashboard/actions.ts` with CRUD actions for Lab Report Profiles
  - [x] Upgrade `uploadReport` action in `actions.ts` to support exact patient lookup by `patient_id`
- [x] 3. Frontend UI Component Layer
  - [x] Create `Source/app/lab/dashboard/LabTestManager.tsx` for managing offered lab tests and essential features
  - [x] Upgrade `Source/app/lab/dashboard/UploadReportForm.tsx` with Searchable Patient Selector and dynamic Test Profile dropdown
  - [x] Update `Source/app/lab/dashboard/page.tsx` with tabbed layout and data fetching for patients and test profiles
- [x] 4. Verification & Testing
  - [x] Run `npm run check` to verify TypeScript and linting integrity
  - [x] Create `walkthrough.md` summarizing all completed upgrades
