# Patient Record Edit Forms Audit & Update

As per the new Walk-In Registration flow, a complete patient profile requires: **Name, Mobile, Email, Gender, and Age**.
Currently, several forms in the system that edit patient data only capture a subset of these fields (e.g., only Name and Mobile).

## Goal
Ensure every patient edit form across the application captures all 5 fields.

## Proposed Changes

### 1. Admin Dashboard (`AdminPatientList.tsx` & `actions.server.ts`)
- **Current State:** The inline edit form for patients only allows editing `Name` and `Mobile Number`.
- **Changes:** 
  - Add inputs for `Email`, `Gender`, and `Age` to the edit form in `AdminPatientList.tsx`.
  - Update `updatePatient` in `actions.server.ts` to accept these new fields.
  - If the `Email` is changed, update it in Firebase Auth as well (using `safeAuthAdmin.updateUser`), similar to how we update the display name.

### 2. Patient Profile Settings (`patient/profile/page.tsx` & `actions.ts`)
- **Current State:** The patient can only edit their `Name` and `Mobile Number`. `Email` is visible but read-only, and `Gender`/`Age` are missing.
- **Changes:**
  - Add inputs for `Gender` and `Age`.
  - **Open Question:** Should patients be allowed to change their own `Email` here? If they change it, we must update Firebase Auth. Currently it says "Email changes require admin assistance". I propose we keep Email read-only here for security, but allow editing Gender and Age. Let me know if you want Email to be editable by patients too.
  - Update `updateProfile` in `actions.ts` to accept `Gender` and `Age`.

### 3. "Complete Profile" Onboarding (`profile/page.tsx` & `actions.ts`)
- **Current State:** Asks for `Name`, `Mobile`, `Gender`, and `Age`.
- **Changes:**
  - Add an optional input for `Email`.
  - Update `updateProfile` to accept and save `Email`.

## Verification Plan
- **Admin:** Log in as admin, expand a patient, verify all 5 fields exist and update correctly.
- **Patient:** Log in as patient, go to Profile, verify Gender and Age can be edited.
- **Onboarding:** Verify a new patient logging in for the first time is asked for their email as well.
