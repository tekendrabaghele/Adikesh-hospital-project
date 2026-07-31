# UI/UX Porting Implementation Plan

You have requested that I pull the exact UI code from your external folder (`/Users/tekendrabaghele/test project/adikesh_new`) and apply it to our Next.js project (`01_client codex`) without breaking the existing backend logic (Prisma fetches, Next.js routing, server actions).

Because `adikesh_new` is built like a Single Page Application (using `activeTab` states to switch between `HomeView`, `DoctorsView`, etc.) and our project uses Next.js App Router, I cannot simply copy/paste the files entirely. I must meticulously extract the Tailwind CSS and HTML structures from the `adikesh_new` components and marry them with our existing Next.js logic.

## Open Questions
- **Scope of Porting:** Should I port *every* view available in `adikesh_new` (e.g., Doctors, Departments, Packages, Lab Tests, Patient Portal)? Or should I start exclusively with the Header, Footer, and Landing Page (`HomeView`) first to ensure the integration goes smoothly?
- **Images/Assets:** The `adikesh_new` repo uses local images (e.g., `/src/assets/images/hospital_hero_...`). Should I copy these assets into our `Source/public/` directory so the images render correctly?

## Proposed Changes

### 1. Global Layout (Header & Footer)
#### [MODIFY] `Source/components/layout/Header.tsx`
- Extract the exact `Header` component from `adikesh_new/apps/web/shared/components/Header.tsx`.
- Replace all SPA `onClick={() => setActiveTab('...')}` handlers with Next.js `<Link href="...">` routing.
- Maintain existing AuthNav and AI Assistant integrations.

#### [MODIFY] `Source/components/layout/Footer.tsx`
- Extract the exact `Footer` component from `adikesh_new/apps/web/shared/components/Footer.tsx`.
- Convert SPA tab handlers to Next.js routing.

### 2. Landing Page
#### [MODIFY] `Source/app/page.tsx`
- Extract the UI structure from `adikesh_new/apps/web/shared/components/HomeView.tsx`.
- Keep the `getCachedHospitalData` server-side fetch logic.
- Replace the hardcoded `DOCTORS` array mapping with our dynamic `doctors.map(...)` from Prisma.
- Ensure all CTA buttons route properly using Next.js instead of triggering SPA modals if they now live on separate pages (like `/book`).

### 3. Additional Pages (If Requested)
#### [MODIFY] `Source/app/doctors/page.tsx`
- Extract UI from `adikesh_new/apps/web/modules/doctors/components/DoctorsView.tsx`.
- Retain the Prisma server-side logic for fetching all active doctors.

#### [MODIFY] `Source/app/patient-portal/page.tsx` (or equivalent)
- Extract UI from `adikesh_new/apps/web/modules/patients/components/PatientPortal.tsx`.
- Retain our Firebase/Prisma auth and data-fetching logic for patient bookings.

## Verification Plan
1. Copy over necessary image assets to `Source/public`.
2. Re-write the React components carefully to ensure no Prisma logic or server actions are deleted.
3. Verify the development server compiles successfully with no TypeErrors.
4. Have you review `http://localhost:3000` to confirm the imported UI looks identical to the `adikesh_new` repo.
