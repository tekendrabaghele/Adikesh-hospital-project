# Task List: Session 028

## Phase 1: Appointment Visibility Bug Fix
- [x] Investigate missing appointments in Doctor/Receptionist portals
- [x] Fix default date filter in `doctor/dashboard/page.tsx` (+30 days)
- [x] Fix default date filter in `receptionist/dashboard/page.tsx` (+30 days)
- [x] Rename "Today's Queue" → "Upcoming Appointments"
- [x] Fix hydration mismatch in `ReceptionistQueue.tsx` (locale='en-US')
- [x] Fix hydration mismatch in `AppointmentList.tsx` (locale='en-US')

## Phase 2: Walk-In Patient Registration Flow
- [x] Design implementation plan for Walk-In form
- [x] Create `WalkInBookingForm.tsx` with patient search
- [x] Implement patient search by name, mobile, email
- [x] Auto-fill form when patient found
- [x] Collect full profile if patient is new (Name, Mobile, Email, Gender, Age)
- [x] Server action: create Prisma User if not exists, then create Appointment

## Phase 3: Patient Edit Forms Audit
- [x] Audit all forms that edit patient records
- [x] Update Admin Patient List to include Email, Gender, Age
- [x] Update `updatePatient` server action to write all 5 fields
- [x] Update Patient Profile Settings to include Gender, Age
- [x] Update `updateProfile` action for Gender, Age
- [x] Update Onboarding Profile to include optional Email

## Phase 4: Patient Search UX Improvements
- [x] Fix z-index overlap on search dropdown
- [x] Remove non-functional "Select" badge from dropdown
- [x] Make entire patient row clickable for selection
- [x] Fix build error: missing `</div>` in `UploadReportForm.tsx`

## Phase 5: UI/UX Port from adikesh_new
- [x] Audit the adikesh_new project structure
- [x] Port `Header.tsx` (SPA → Next.js Links, retain AuthNav)
- [x] Port `Footer.tsx` (SPA → Next.js Links)
- [x] Port `Logo.tsx` (SVG cross+leaf mark)
- [x] Copy `hospitalData.ts` constants to `Source/utils/hospitalData.ts`
- [x] Port `HomeView.tsx` → `page.tsx` (retain Prisma fetch for doctors)
- [x] Fix `ReferenceError: User is not defined` in page.tsx

## Phase 6: Documentation & History Correction
- [x] Correct session logging (moved prompts from session_027 to session_028)
- [x] Delete falsely created v2 artifacts from session_027
- [x] Save final artifacts as v3 in session_028
- [x] Write full `context_v5.md` for session state
- [x] Write full `walkthrough_v4.md` for session summary
- [x] Write this `task_v4.md`
- [x] Update `Doc/CHANGELOG.md`
- [ ] Commit and push changes to git

## Phase 7: Tomorrow's Work (Next Session)
- [ ] Port Doctors Page (`/doctors`) from adikesh_new
- [ ] Port Departments Page (`/departments`) from adikesh_new
- [ ] Port Lab Tests Page (`/lab-tests`) from adikesh_new
- [ ] Port Health Packages Page (`/packages`) from adikesh_new
- [ ] Port Patient Portal Page (`/patient-portal`) from adikesh_new
- [ ] Wire Departments/Packages to Prisma tables (long term)
