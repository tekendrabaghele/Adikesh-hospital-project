# Edit Staff Feature Implementation

Currently, Admins can view and remove staff members on the Admin Dashboard. To allow editing of staff details (Name, Mobile, Password, etc.), we need to build an "Edit" interface and backend logic.

## Proposed Changes

### 1. Backend Server Action
- `[MODIFY] Source/app/admin/dashboard/actions.ts`: Add a new `updateStaff` server action.
  - Will accept `staff_id`, `name`, `mobile_number`, `role`, and `password`.
  - **Database Update**: Updates the Prisma `User` record with the new name, mobile, and role.
  - **Firebase Update**: If a new password is provided, uses the Firebase Admin SDK (`authAdmin.updateUser`) to securely update the user's password and display name.

### 2. Frontend User Interface
- `[NEW] Source/app/admin/dashboard/EditStaffDialog.tsx`: Create a new Client Component using our existing Tailwind/shadcn-inspired patterns. 
  - Instead of taking up space on the page, the "Edit" button will open a clean, floating **Modal Dialog** containing the edit form pre-filled with the staff's current details.
- `[MODIFY] Source/app/admin/dashboard/page.tsx`: 
  - Add the "Edit" button next to the "Remove" button in the staff list.
  - Pass the staff object into the `EditStaffDialog` component.

## Verification Plan
- Attempt to edit a staff member's name and role; verify it updates instantly on the dashboard without reloading.
- Attempt to change a staff member's password; verify that the Firebase authentication credentials update correctly.

> [!IMPORTANT]
> **User Review Required**
> I plan to implement the edit form as a popup **Modal/Dialog** so it doesn't clutter the dashboard interface. Is a popup Modal acceptable, or would you prefer the edit form to expand directly inline underneath the staff member's name? Click **Proceed** if the Modal approach is good!
