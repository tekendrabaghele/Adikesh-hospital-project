# Sync Rich Doctor Profile Data to Public UI

The previous session successfully built the Admin backend to capture the massive "Yashoda-style" rich portfolio data for Doctors (qualifications, experience, biography, research, awards, etc.). However, this rich data is currently siloed in the Admin panel. The public-facing pages still use basic fallback/hardcoded templates (e.g., `"Specialist"`).

This plan fixes the synchronization by wiring the `DoctorProfile` database records directly into the public-facing pages and global search system.

## User Review Required

> [!IMPORTANT]
> Please review the design sections for the new `[id]/page.tsx` (the detailed Doctor Profile page). Does this match the structural vision you had for the Yashoda-like profiles?

## Proposed Changes

### Public Doctors Directory
We will update the main public doctors list to fetch and display actual profile data rather than hardcoded fallbacks.

#### [MODIFY] [page.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/doctors/page.tsx)
- Include `doctor_profile` in the Prisma `findMany` query.
- Replace the hardcoded `"Specialist"` text with `doc.doctor_profile?.designation || doc.doctor_profile?.speciality`.
- Replace the hardcoded `"Joined: {Year}"` with actual experience years.
- Display the doctor's actual image (`image_url`) instead of a generated initial-avatar if the image exists.
- Link the doctor card to their new detailed profile page (`/doctors/[id]`).

### Public Detailed Doctor Profile (Yashoda-style)
We will create a new dynamic route to display the rich data collected in the Admin panel.

#### [NEW] [page.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/doctors/[id]/page.tsx)
- Create a comprehensive Next.js page component.
- **Hero Section**: Doctor's image, full name, designation, qualifications, and a prominent "Book Appointment" button.
- **Tabs/Sections**: 
  - *About*: The `about_bio` and `languages_spoken`.
  - *Expertise & Services*: `expertise` and `services_offered`.
  - *Education*: `education_fellowships`.
  - *Research & Awards*: `research_publications` and `awards_honors`.
- **Design**: Premium, modern, using glassmorphism, subtle animations, and Shadcn tabs/cards to emulate the Yashoda Hospital profile aesthetic.

### Global Search
We will update the site-wide search overlay to index and display the rich doctor data.

#### [MODIFY] [route.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/api/search/route.ts)
- Update the Prisma query to include the `doctor_profile` relation.
- Add `doctor_profile.speciality` and `doctor_profile.expertise` to the Fuse.js search keys so patients can search by disease/specialty to find doctors.

#### [MODIFY] [GlobalSearch.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/components/layout/GlobalSearch.tsx)
- Update the search UI to render the doctor's actual image and speciality next to their name in the search results drop-down.

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure the new dynamic route and updated Prisma queries compile successfully with Next.js 16/15 Async Params correctly awaited.

### Manual Verification
- Navigate to the public `/doctors` page to verify hardcoded data is gone.
- Click on a doctor to verify the Yashoda-style detailed `/doctors/[id]` page renders correctly.
- Open the Global Search overlay, type a speciality (e.g., "Cardiology"), and verify the correct doctor is returned.
