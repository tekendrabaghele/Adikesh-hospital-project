# Admin Departments & Services Management

The goal is to replace the hardcoded "Departments" and "Services" on the public website with dynamic data driven by the SQLite database, and provide the Admin with a secure interface to manage (Create, Read, Update, Delete) this data.

## User Review Required

> [!IMPORTANT]
> The current hardcoded `/departments` page uses specific Lucide icons (HeartPulse, Brain, etc.) and Tailwind colors for each department. Since the database `Department` model only stores `name` and `description`, we have two options for the dynamic page:
> 1. **Ponytail (Minimalist)**: Use a uniform, professional default hospital icon and primary color for all dynamically loaded departments.
> 2. **Extended**: I can automatically assign a generic icon based on the department name (e.g., if name contains "Cardio" use Heart icon), or add an icon field to the DB (requires migration). 
> 
> *I recommend Option 1 (Minimalist) for now to get the feature shipped quickly without database migrations.*

## Proposed Changes

---

### 1. Admin Management Interface

Create a unified interface for the Admin to manage both Departments and Services.

#### [NEW] `Source/app/admin/data/page.tsx`
- Create a new route for "Clinical Data Management".
- Add tabs or side-by-side cards for "Departments" and "Services".
- Implement forms to add new records (`name`, `description` for Departments; `name`, `description`, `price` for Services).
- List existing records with options to delete them.

#### [NEW] `Source/app/admin/data/actions.ts`
- Implement secure Server Actions (`createDepartment`, `deleteDepartment`, `createService`, `deleteService`).
- Enforce the `ADMIN` role check on the server side.

#### [MODIFY] `Source/app/admin/dashboard/page.tsx`
- Add a prominent link/button in the Admin Dashboard: "Manage Clinical Data (Departments & Services)" that links to `/admin/data`.

---

### 2. Public Pages Dynamic Integration

Update the public-facing pages to fetch real data from the database.

#### [MODIFY] `Source/app/departments/page.tsx`
- Replace the hardcoded `DEPARTMENTS` array.
- Fetch all departments from the database using Prisma.
- Render them using the existing `Card` UI component (with a generic medical icon if Option 1 is chosen).

#### [NEW] `Source/app/services/page.tsx`
- The Project Status indicated `/services` was built, but the file doesn't exist. I will create it.
- Fetch all services from the database using Prisma.
- Display them in a clean, modern grid or list, highlighting the `name`, `description`, and `price`.

---

### 3. Traceability Updates

#### [MODIFY] `Doc/PROJECT_STATUS.md`
- Update the status of "Admin: manage departments/services" from Not Built to Built.
- Correct the status of `/services` to reflect its actual implementation.

## Verification Plan

### Automated Tests
- Run `npm run build` and `npx tsc --noEmit` to ensure type safety and build correctness.

### Manual Verification
1. Login as Admin, navigate to "Manage Clinical Data", and create a new Department (e.g., "Radiology") and Service (e.g., "MRI Scan - ₹5000").
2. Navigate to the public `/departments` route as an unauthenticated user and verify "Radiology" appears.
3. Navigate to the public `/services` route and verify the "MRI Scan" appears with its pricing.
