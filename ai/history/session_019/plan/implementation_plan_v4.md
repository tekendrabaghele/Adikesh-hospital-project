# Dynamic Data Replacement Implementation Plan

The objective is to fix the oversight where several public-facing UI components (Home Page, About Page, Global Header, Global Footer) were built using hardcoded marketing strings instead of fetching the available entities from the database.

## User Review Required

> [!NOTE]
> Currently, the system lacks a dynamic `/departments/[slug]` route. All department links in the header and footer will be updated to point to the main `/departments` directory page to avoid `404 Not Found` errors.
> 
> For the "About Us" page, instead of hardcoded "Dr. Sharma" and "Dr. Gupta", we will dynamically fetch the top 2 doctors from the database (along with their `doctor_profile.designation`) to display in the Leadership/Specialists section.

## Proposed Changes

### Global Navigation
#### [MODIFY] `Source/components/layout/Header.tsx`
- Move the static `navItems` array inside the `Header` component.
- Dynamically fetch `departments` from the database.
- Map the fetched departments into the `Specialities` dropdown instead of the hardcoded list (Cardiology, Neurology, etc.).

#### [MODIFY] `Source/components/layout/Footer.tsx`
- Refactor the component to be an `async` Server Component.
- Fetch `departments` and map the first 4 into the "Departments" footer column, replacing the hardcoded `<li>` items.
- Point the links to `/departments`.

### Public Pages
#### [MODIFY] `Source/app/page.tsx` (Home Page)
- **Floating Badges**: Replace the hardcoded `Cardiology`, `Neurology`, and `Orthopedics` strings on the Hero image with `departments[0]?.name`, `departments[1]?.name`, and `departments[2]?.name`.
- **Centers of Excellence**: Remove the 3 hardcoded manual cards. Instead, `.map()` over `departments.slice(0, 3)` to generate the cards dynamically.

#### [MODIFY] `Source/app/about/page.tsx` (About Page)
- Refactor the component to be `async`.
- Fetch `prisma.user.findMany({ where: { role: 'DOCTOR' }, take: 2, include: { doctor_profile: true } })`.
- Replace the hardcoded "Dr. Sharma" and "Dr. Gupta" in the Leadership section with these dynamically fetched database records.

## Verification Plan
- Load the Home page and ensure the "Centers of Excellence" reflect the actual departments stored in the database.
- Hover over "Specialities" in the Header to ensure the dropdown list dynamically matches the DB.
- Check the Footer to ensure dynamic department names appear.
- Check the About page to ensure real doctors are displayed.
