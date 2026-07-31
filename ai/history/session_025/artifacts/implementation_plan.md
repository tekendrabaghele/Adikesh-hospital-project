# Simplify Patient Registration & Enforce Profile Completion

We will simplify the registration flow to only require an Email and Password. The mobile number and other details will be collected during a mandatory "Profile Completion" step before a user is allowed to book an appointment.

## User Review Required

> [!IMPORTANT]
> **Booking Form Fields:** Previously, you requested that Full Name and Mobile Number remain editable directly on the Booking Form. With this new flow, patients *must* complete their profile before reaching the Booking page. 
> Should I **remove** the Name and Mobile inputs from the Booking Form entirely (since they are now managed in the Profile), or keep them as **read-only** summaries? The plan below assumes we will keep them as read-only summaries for clarity, but they can be removed if preferred.

## Proposed Changes

---

### Database Schema (Prisma)

We need to make `name` and `mobile_number` optional during initial registration, and add the new `gender` and `age` fields to the `User` model.

#### [MODIFY] `Source/prisma/schema.prisma`
- Change `name` from `String` to `String?`
- Change `mobile_number` from `String` to `String?`
- Add `gender String?`
- Add `age Int?`
- The `@@unique([hospital_id, mobile_number])` constraint will safely allow multiple `null` values in SQLite for users who haven't completed their profile yet.

---

### Registration Flow

#### [MODIFY] `Source/app/register/page.tsx`
- Remove the "Full Name" and "Mobile Number" input fields from the UI.
- Remove client-side validation for the mobile number.

#### [MODIFY] `Source/app/api/auth/register/route.ts`
- Remove the server-side requirements for `name` and `mobile_number`.
- Create the Prisma `User` record with `name: null` and `mobile_number: null`.

#### [MODIFY] `Source/app/api/auth/verify-firebase/route.ts`
- Update the OAuth auto-creation logic to no longer use placeholders (like `Math.random()`) for the mobile number. It will now properly insert `null`.

---

### Profile Completion

#### [NEW] `Source/app/profile/page.tsx`
- Create a dedicated Profile Completion page.
- Collect: `name`, `mobile_number`, `gender`, and `age`.
- Server action to securely update the authenticated user's record in the database.
- Redirect back to `/book` (or the intended destination) upon successful completion.

---

### Booking Enforcement

#### [MODIFY] `Source/app/book/page.tsx`
- Add a strict profile completion check after authentication:
  ```typescript
  if (!user.name || !user.mobile_number || !user.gender || !user.age) {
    redirect('/profile?callbackUrl=/book');
  }
  ```
- Pass the completed profile details down to the `BookForm`.

#### [MODIFY] `Source/app/book/BookForm.tsx`
- Convert the Name and Mobile inputs to `readOnly` (similar to Email) since they are now strictly managed via the Profile Completion flow.

## Verification Plan

### Automated Tests
- Run `npx tsc --noEmit` to ensure making `name` and `mobile_number` optional doesn't break existing TypeScript assumptions.

### Manual Verification
1. Run `npx prisma db push` to apply schema changes.
2. Register a new user with *only* email and password.
3. Attempt to navigate to `/book` and verify redirection to `/profile`.
4. Fill out the Profile (Name, Mobile, Age, Gender) and verify redirection back to `/book`.
5. Verify the Booking form correctly locks the Profile information as read-only.
