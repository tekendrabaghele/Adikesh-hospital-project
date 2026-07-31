# Goal Description

The goal is to build a comprehensive **Doctor Management** module for the Admin Panel. 
1. The "Total Doctors" card on the main dashboard will become clickable, linking to a new `/admin/doctors` management hub.
2. The management hub will allow admins to **Create, Read, Update, and Delete** doctor profiles.
3. Inspired by the extensive details found on Yashoda Hospitals' doctor profiles, we will capture a rich set of data for each doctor, allowing this data to be utilized throughout the application (e.g., public directories, booking flows).

## User Review Required

- **Schema Approach**: Since the `User` model is shared across Patients, Admins, and Receptionists, I propose creating a dedicated `DoctorProfile` database table that links 1-to-1 with the `User` table. This keeps the database clean while allowing doctors to have massive amounts of metadata.
- **Complex Fields**: For fields like "Expertise", "Awards", and "Education", I propose storing them as plain text (separated by newlines or bullet points) for simplicity in the MVP. We can render them as rich lists on the frontend. Alternatively, they can be stored as JSON arrays. Please confirm if simple text areas (newline separated) are acceptable for data entry.

## Proposed Changes

### 1. Database Schema Updates
#### [MODIFY] `Source/prisma/schema.prisma`
- Add a new `DoctorProfile` model containing fields extracted from the reference:
  - `designation` (e.g., Consultant ENT Surgeon)
  - `qualifications` (e.g., MBBS, MS)
  - `experience_years` (e.g., 15)
  - `speciality` (e.g., ENT)
  - `location_branch` (e.g., Malakpet)
  - `languages_spoken` (e.g., English, Telugu, Hindi)
  - `about_bio` (Detailed biography)
  - `expertise` (Text list)
  - `services_offered` (Text list)
  - `professional_memberships` (Text list)
  - `education_fellowships` (Text list)
  - `awards_honors` (Text list)
  - `research_publications` (Text list)
  - `image_url` (Profile picture)
- Establish a 1-to-1 relation from `User` to `DoctorProfile` (`onDelete: Cascade`).

### 2. Admin Dashboard Updates
#### [MODIFY] `Source/app/admin/dashboard/page.tsx`
- Wrap the "Total Doctors" card in a Next.js `<Link href="/admin/doctors">`.
- Add hover effects to indicate clickability.

### 3. Doctor Management Routes & Components
#### [NEW] `Source/app/admin/doctors/page.tsx`
- List view of all doctors showing their Name, Speciality, and Location.
- Includes "Add New Doctor" button and "Edit/Delete" actions per row.

#### [NEW] `Source/app/admin/doctors/actions.server.ts`
- Server actions to handle database mutations (`createDoctor`, `updateDoctor`, `deleteDoctor`).

#### [NEW] `Source/app/admin/doctors/DoctorForm.tsx` (and `new/page.tsx`, `[id]/edit/page.tsx`)
- A comprehensive, tabbed form UI to handle the massive amount of data entry required without overwhelming the admin.
- **Tab 1: Basic Info** (User details, Auth, Image URL)
- **Tab 2: Professional Details** (Designation, Experience, Speciality, Languages)
- **Tab 3: Rich Portfolio** (About, Expertise, Memberships, Awards, etc.)

## Verification Plan

### Database & Types
- Run `npx prisma db push` and `npx prisma generate` to apply schema changes.

### Manual Verification
1. Click the "Total Doctors" card on the dashboard to ensure it routes to `/admin/doctors`.
2. Use the "Add New Doctor" button to fill out the comprehensive multi-tab form.
3. Submit the form and verify the new doctor appears in the list.
4. Edit the newly created doctor to verify all rich fields (Expertise, Awards) load and save correctly.
5. Delete a test doctor to ensure cascading deletion works cleanly.