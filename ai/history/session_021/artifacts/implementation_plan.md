# Lab Technician Dashboard Upgrade (Exact Patient Selection & Lab Report Profiles)

Upgrade the Lab Technician Dashboard (`/lab/dashboard`) to eliminate data discrepancies during report uploads and empower lab technicians/owners to create and manage a rich catalog of offered lab report profiles with essential features.

## User Review Required

> [!IMPORTANT]
> **New Database Table Required**: We will introduce a new model `LabTestProfile` in Prisma and run `npx prisma db push` to synchronize the local SQLite database (`dev.db`). We will also update `schema.sql` and `Doc/DATABASE.md` to maintain documentation as the single source of truth.

> [!TIP]
> **UI Architecture Enhancement**: To keep the dashboard clean and intuitive, we will introduce a tabbed layout on `/lab/dashboard`:
> 1. **Upload & Recent Reports Tab**: Features an interactive, searchable patient dropdown (by Name/Mobile) to guarantee 100% exact patient matching, plus a dynamic Report Type dropdown linked to the active lab report catalog.
> 2. **Lab Report Catalog Manager Tab**: A dedicated management suite where lab technicians/owners can create, edit, view, and disable offered lab report profiles (Name, Test Code, Category, Price, Turnaround Time, and Essential Features/Parameters Covered).

## Open Questions

- No clarifying questions needed. The requirements are clear and align perfectly with our multi-tenant hospital architecture.

## Proposed Changes

---

### Database & Documentation Layer

#### [MODIFY] [schema.prisma](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/prisma/schema.prisma)
- Add `model LabTestProfile`:
  ```prisma
  model LabTestProfile {
    id                String   @id @default(uuid())
    hospital_id       String
    name              String   // e.g., "Complete Blood Count (CBC)"
    code              String?  // e.g., "HEM-01"
    category          String   // e.g., "Blood Test", "Pathology", "Radiology", "Microbiology"
    essential_features String? // Description of parameters checked / fasting rules / clinical value
    price             Float?   // e.g., 500
    turnaround_time   String?  // e.g., "24 Hours", "Same Day"
    is_active         Boolean  @default(true)
    created_at        DateTime @default(now())

    hospital          Hospital @relation(fields: [hospital_id], references: [id], onDelete: Cascade)
  }
  ```
- Add relation `lab_test_profiles LabTestProfile[]` to `model Hospital`.

#### [MODIFY] [schema.sql](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/schema.sql)
- Append the corresponding raw SQL `CREATE TABLE "LabTestProfile" (...)` statement to ensure the SQL reference remains 100% in sync with Prisma.

#### [MODIFY] [DATABASE.md](file:///Users/tekendrabaghele/projects/01_client%20codex/Doc/DATABASE.md)
- Document the new `LabTestProfiles` entity under Core Entities and update schema notes.

---

### Backend API / Server Actions Layer

#### [MODIFY] [actions.ts](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/lab/dashboard/actions.ts)
- Add server actions for Lab Test Profile CRUD:
  - `createLabTestProfile(formData: FormData)`: Validates inputs, creates profile for `user.hospital_id`, calls `revalidatePath('/lab/dashboard')`.
  - `updateLabTestProfile(id: string, formData: FormData)`: Updates existing profile.
  - `deleteLabTestProfile(id: string)`: Deletes or deactivates a profile.
  - `toggleLabTestProfileStatus(id: string, currentStatus: boolean)`: Quick toggle between active/inactive.
- Upgrade `uploadReport(formData: FormData)`:
  - Accept `patient_id` in addition to `patient_mobile`.
  - Perform lookup by `id` directly (`where: { id: patientId, hospital_id: user.hospital_id }`), eliminating typo risks and guaranteeing exact patient data matching.

---

### Frontend UI Layer (Lab Technician Dashboard)

#### [MODIFY] [page.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/lab/dashboard/page.tsx)
- Fetch all active patients in the hospital:
  ```ts
  const patients = await prisma.user.findMany({
    where: { hospital_id: user.hospital_id, role: 'PATIENT', status: 'ACTIVE' },
    select: { id: true, name: true, mobile_number: true, email: true },
    orderBy: { name: 'asc' },
  });
  ```
- Fetch all lab test profiles for the hospital:
  ```ts
  const testProfiles = await prisma.labTestProfile.findMany({
    where: { hospital_id: user.hospital_id },
    orderBy: [ { category: 'asc' }, { name: 'asc' } ],
  });
  ```
- Wrap the dashboard content in a clean, responsive `<Tabs defaultValue="upload">` structure with two tabs: **"Upload & Recent Reports"** and **"Lab Report Catalog"**.
- Pass `patients` and active `testProfiles` to `<UploadReportForm />`.
- Pass all `testProfiles` to the new `<LabTestManager />` component in the second tab.

#### [MODIFY] [UploadReportForm.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/lab/dashboard/UploadReportForm.tsx)
- Replace the plain `patient_mobile` text input with an interactive **Searchable Patient Selector**:
  - Allows typing a patient's name or mobile number to instantly filter the list.
  - Displays a visual badge of the selected patient (`Name — Mobile — ID`), ensuring zero discrepancy in data selection.
- Replace the hardcoded `report_type` select with a dynamic selector populated from `testProfiles`:
  - Group options by category (e.g., Blood Test, Radiology, Pathology).
  - When a test profile is selected, render an informational card below displaying its **Essential Features / Parameters Covered**, turnaround time, and price so the lab tech can verify they are attaching the correct test report.

#### [NEW] [LabTestManager.tsx](file:///Users/tekendrabaghele/projects/01_client%20codex/Source/app/lab/dashboard/LabTestManager.tsx)
- Build a client component for Lab Technicians and Owners to manage their catalog:
  - **Add/Edit Modal or Card Form**: Inputs for Test Name, Test Code, Category (with suggested standard lab categories), Price, Turnaround Time, and a detailed Textarea for **Essential Features / Clinical Parameters Covered**.
  - **Catalog Grid/Table**: Displays all offered lab reports with badges for Category and Active/Inactive status, along with quick actions to Edit, Toggle Status, or Delete.

---

## Verification Plan

### Automated Tests
- Run database schema push in dry-run or directly to verify no schema syntax errors:
  ```bash
  cd Source && npx prisma db push --accept-data-loss
  ```
- Run TypeScript typechecking and ESLint to verify zero type mismatches in the new components and server actions:
  ```bash
  cd Source && npm run check
  ```

### Manual Verification
- Access the local development server at `http://localhost:3000/login` and log in as a Lab Technician (or provision a test lab technician via Admin dashboard).
- Navigate to `/lab/dashboard`.
- Verify Tab 2 (**Lab Report Catalog**):
  - Create 2 new Lab Report Profiles (e.g., "Complete Blood Count (CBC)" under "Blood Test" with essential features, and "Chest X-Ray PA View" under "Radiology").
  - Test editing and toggling the active status of a profile.
- Verify Tab 1 (**Upload & Recent Reports**):
  - Test the **Searchable Patient Selector**: type a patient name or mobile number, verify instant filtering, and select the patient.
  - Select one of the newly created Lab Report Profiles from the Report Type dropdown; verify that the "Essential Features" info box appears dynamically.
  - Upload a sample PDF or image report and verify that it saves successfully and links to the exact patient without errors.
