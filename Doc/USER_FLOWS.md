---
Document: USER_FLOWS.md
Version: 3.2.0
Status: Draft
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: Today
Last Updated: 2026-07-30
Review Status: Pending
Next Review Date: To be defined
---

# User Flows

## Overview

This document outlines the step-by-step user workflows for the Adikesh Multispeciality Hospital Management Platform. It serves as a blueprint for frontend and backend implementation.

---

## 1. First-time Visitor Flow
- **Actor**: Public Visitor
- **Preconditions**: None.
- **Main Flow**:
  1. Visitor lands on the Home Page.
  2. Browses through Services, Doctors, and Facilities.
  3. Navigates to the 'Contact' or 'Book Appointment' page.
- **Alternative Flow**: Visitor uses global search to find a specific doctor or service instantly. Global Search uses a glassmorphism overlay and Fuse.js for rapid in-memory fuzzy matching.
- **Exception Flow**: Page load fails (displays 500 Error Page).
- **Security Notes**: Search catalog is cached via `unstable_cache` preventing database DoS.
- **Future Expansion**: AI chatbot assistance on the Home Page.

---

## 2. Patient Registration
- **Actor**: Receptionist (Walk-in) or Patient (Online)
- **Preconditions**: Unregistered mobile number.
- **Main Flow**:
  1. Actor enters basic details (Name, DOB, Mobile, Gender).
  2. System validates input.
  3. System creates a Patient profile in the database.
  4. Welcome WhatsApp message is sent to the patient.
- **Alternative Flow**: Patient registers via self-service kiosk (Future).
- **Exception Flow**: Mobile number already exists (prompts to login instead).
- **Security Notes**: Input sanitization to prevent XSS. Data encryption at rest for PII.
- **Future Expansion**: Aadhaar/ID card OCR integration for quick registration.

---

## 3. Patient Login (Firebase Email/Password)
- **Actor**: Patient
- **Preconditions**: Patient account exists in Firebase (created at registration).
- **Main Flow**:
  1. Patient enters their Email and Password on the login screen.
  2. Firebase client SDK validates credentials via `signInWithEmailAndPassword()`.
  3. On success, Firebase returns an ID token.
  4. Client POSTs the ID token to `POST /api/auth/verify-firebase`.
  5. Server verifies the ID token via Firebase Admin SDK.
  6. Firebase native HTTP-only session cookie is set (`admin.auth().createSessionCookie()`). Patient is redirected to `/patient/dashboard`.
- **Alternative Flow**: Patient clicks "Forgot Password?" → Firebase `sendPasswordResetEmail()` is triggered.
- **Exception Flow**:
  - Wrong credentials → Firebase returns `auth/wrong-password`, generic error shown.
  - Too many failed attempts → Firebase returns `auth/too-many-requests` (IP-level rate limit).
- **Security Notes**: Firebase handles brute-force protection. Session cookie is HTTP-only, Secure, SameSite=Strict, 5-day expiry.
- **Future Expansion**: WhatsApp OTP login if Firebase Blaze plan activated.

---

## 4. Appointment Booking
- **Actor**: Patient or Receptionist
- **Preconditions**: Patient must be logged in. Unauthenticated users are redirected to login.
- **Main Flow**:
  1. Navigate to `/book`. (If not logged in, redirects to `/login` and back).
  2. Select Doctor.
  3. View available dates and time slots.
  4. Select a time slot.
  5. Confirm booking details.
  6. System creates Appointment record (Status: Requested).
- **Alternative Flow**: Booking without a specific doctor (assigns next available).
- **Exception Flow**: Selected slot becomes unavailable during checkout (System prompts to select another slot).
- **Security Notes**: Authorization check to prevent booking on behalf of others (unless Receptionist).
- **Future Expansion**: Payment gateway integration to collect consultation fees upfront.

---

## 5. Appointment Confirmation
- **Actor**: System / Receptionist
- **Preconditions**: Appointment status is 'Requested'.
- **Main Flow**:
  1. Receptionist reviews the appointment.
  2. Receptionist clicks 'Confirm'.
  3. System updates status to 'Confirmed'.
  4. WhatsApp confirmation message is sent to the patient.
- **Alternative Flow**: Auto-confirmation if pre-paid online.
- **Exception Flow**: Doctor is suddenly unavailable (Receptionist calls patient to reschedule).
- **Security Notes**: Audit log captures who confirmed the appointment.
- **Future Expansion**: Automated confirmation via AI rules.

---

## 6. Appointment Cancellation/Reschedule
- **Actor**: Patient, Doctor, or Receptionist
- **Preconditions**: Appointment status is 'Requested' or 'Confirmed'.
- **Main Flow**:
  1. Actor navigates to 'My Appointments' and selects 'Cancel/Reschedule'.
  2. If Rescheduling, selects new date/time.
  3. System updates the Appointment record.
  4. WhatsApp notification sent to relevant parties (Patient/Doctor).
- **Alternative Flow**: Doctor cancels all appointments for the day due to emergency.
- **Exception Flow**: Attempting to cancel an already completed appointment (System blocks action).
- **Security Notes**: Patients can only cancel their own appointments.
- **Future Expansion**: Automated refund processing upon cancellation.

---

## 7. Patient Report Upload
- **Actor**: Lab Technician
- **Preconditions**: Logged in as Lab Technician. Patient exists.
- **Main Flow**:
  1. Tech searches for Patient via ID or Mobile Number.
  2. Selects 'Upload Report'.
  3. Fills in report metadata (Type, Date, Doctor).
  4. Attaches PDF document.
  5. System securely uploads file to cloud storage and saves the URL.
- **Alternative Flow**: Batch uploading multiple reports for different patients via barcode matching.
- **Exception Flow**: File size exceeds limit or invalid format (System shows error toast).
- **Security Notes**: File type validation (only PDF). Virus scanning on upload.
- **Future Expansion**: Direct integration with Lab Information System (LIS) for auto-uploads.

---

## 8. Patient Report Viewing
- **Actor**: Patient or Doctor
- **Preconditions**: Logged in. Report has been uploaded.
- **Main Flow**:
  1. Navigate to 'Reports' section.
  2. View list of available reports.
  3. Click on a specific report.
  4. System fetches the file and renders a secure preview in the browser.
- **Alternative Flow**: Doctor views reports directly from the active consultation screen.
- **Exception Flow**: File is corrupted or cloud storage is down (Displays error state).
- **Security Notes**: Backend verifies `patient_id` matches the requester's ID or validates Doctor access.
- **Future Expansion**: Inline annotations by Doctors on the report PDF.

---

## 9. Report Download
- **Actor**: Patient or Doctor
- **Preconditions**: Logged in. Previewing a report.
- **Main Flow**:
  1. User clicks 'Download' button.
  2. Backend generates a short-lived, pre-signed URL from cloud storage.
  3. Browser initiates file download.
- **Alternative Flow**: Bulk download as a ZIP file.
- **Exception Flow**: Pre-signed URL expires before download completes.
- **Security Notes**: Pre-signed URLs must expire within 5-10 minutes to prevent unauthorized sharing.
- **Future Expansion**: Password-protected PDFs sent via email.

---

## 10. WhatsApp Notification Flow
- **Actor**: System (Automated)
- **Preconditions**: Action triggered (e.g., Booking, Result ready).
- **Main Flow**:
  1. Event emitted in backend.
  2. Notification Service catches event.
  3. Calls 3rd-party WhatsApp Business API with pre-approved template.
  4. Message delivered to Patient's mobile.
- **Alternative Flow**: Patient replies to message (triggers basic bot response).
- **Exception Flow**: Delivery failure due to invalid number (Logs error, falls back to SMS).
- **Security Notes**: Ensure no highly sensitive medical data (e.g., HIV status) is sent in plain text over WhatsApp.
- **Future Expansion**: Two-way interactive WhatsApp bot for rescheduling.

---

## 11. Doctor / Staff Login
- **Actor**: Doctor, Receptionist, Lab Tech
- **Preconditions**: Staff account provisioned by Admin via `/api/admin/users`.
- **Main Flow**:
  1. Enters Email and Password on `/login`.
  2. Firebase client SDK validates credentials.
  3. Client POSTs ID token to `POST /api/auth/verify-firebase`.
  4. Firebase Admin SDK creates HTTP-only session cookie with `role: doctor` (or respective role).
  5. Middleware reads `role` cookie and redirects to the appropriate dashboard.
- **Alternative Flow**: OAuth login via Hospital Google Workspace (Future).
- **Exception Flow**: Incorrect password → Firebase generic error shown.
- **Security Notes**: Firebase rate-limits failed attempts automatically. Role is set server-side, not client-side.
- **Future Expansion**: Enforce 2FA/MFA for all medical staff.

---

## 12. Doctor Dashboard Workflow
- **Actor**: Doctor
- **Preconditions**: Logged in as Doctor.
- **Main Flow**:
  1. Views 'Today's Patients' list.
  2. Clicks on the first patient.
  3. Reviews Patient History and previous reports.
  4. Conducts consultation.
  5. Enters consultation notes/e-prescription.
  6. Marks appointment as 'Completed'.
- **Alternative Flow**: Marks patient as 'No-Show' if they don't arrive.
- **Exception Flow**: Session expires during consultation (Notes are auto-saved to local storage/draft).
- **Security Notes**: Restrict access to only patients assigned to this doctor.
- **Future Expansion**: Voice-to-text dictation for consultation notes.

---

## 13. Reception Workflow
- **Actor**: Receptionist
- **Preconditions**: Logged in as Receptionist.
- **Main Flow**:
  1. Views master calendar for all doctors.
  2. Handles incoming calls and walk-ins.
  3. Registers new patients or looks up existing ones.
  4. Books, confirms, or reschedules appointments.
  5. Updates patient queue status.
- **Alternative Flow**: Blocks out time on a doctor's calendar for internal meetings.
- **Exception Flow**: System goes offline (reverts to manual tracking until sync).
- **Security Notes**: Cannot view sensitive medical reports, only appointment metadata.
- **Future Expansion**: Integrated VoIP calling directly from the dashboard.

---

## 14. Lab Technician Workflow
- **Actor**: Lab Technician
- **Preconditions**: Logged in as Lab Tech.
- **Main Flow**:
  1. Views list of pending lab tests prescribed by doctors.
  2. Collects sample and marks status as 'Processing'.
  3. Upon completion, uploads the PDF result.
  4. Marks test as 'Completed', triggering notification to Patient/Doctor.
- **Alternative Flow**: Flags a sample as 'Rejected' (e.g., contaminated), requesting a redraw.
- **Exception Flow**: Upload fails due to network error (Tech clicks 'Retry').
- **Security Notes**: File upload sanitization.
- **Future Expansion**: Barcode printing for sample tracking.

---

## 15. Admin Workflow
- **Actor**: Administrator
- **Preconditions**: Logged in as Admin.
- **Main Flow**:
  1. Views global hospital analytics dashboard.
  2. Adds a new Doctor profile and assigns credentials.
  3. Updates Hospital Services and pricing on the website CMS.
  4. Reviews system audit logs.
- **Alternative Flow**: Temporarily suspends a staff member's account.
- **Exception Flow**: Attempting to delete an active doctor with pending appointments (System blocks deletion).
- **Security Notes**: Full RBAC verification on all admin endpoints.
- **Future Expansion**: Automated compliance reporting module.

---

## 16. Forgot Login Flow
- **Actor**: Staff (Doctor/Reception/Admin)
- **Preconditions**: Staff forgets password.
- **Main Flow**:
  1. Clicks 'Forgot Password'.
  2. Enters registered email.
  3. Receives secure password reset link.
  4. Clicks link, enters new password.
  5. Logs in with new credentials.
- **Alternative Flow**: N/A for patients (they use passwordless OTP).
- **Exception Flow**: Email not found (Shows generic message to prevent enumeration).
- **Security Notes**: Reset tokens expire in 15 minutes and are single-use.
- **Future Expansion**: Admin forced password reset via dashboard.

---

## 17. Logout Flow
- **Actor**: Any authenticated user
- **Preconditions**: User is logged in.
- **Main Flow**:
  1. User clicks 'Logout' in the header/sidebar.
  2. Client calls `POST /api/auth/logout`.
  3. Backend clears the `session` and `role` HTTP-only cookies.
  4. Redirects to public Home Page.
- **Alternative Flow**: Firebase `revokeRefreshTokens()` called for high-security logout.
- **Exception Flow**: Network drop during logout (Cookie cleared locally via client SDK).
- **Security Notes**: Vital for shared devices in the hospital.
- **Future Expansion**: Global logout across all devices.

---

## 18. Error Handling Flows
- **Actor**: System/User
- **Preconditions**: An error occurs.
- **Main Flow**:
  1. 404 Error: User visits invalid URL -> Shows custom 404 page with 'Back to Home' button.
  2. 500 Error: Server crashes -> Shows friendly 500 page, logs error to Sentry/monitoring.
  3. API Error: Form submission fails -> Displays contextual Toast/Alert with actionable text.
- **Alternative Flow**: Retry mechanisms for transient network failures.
- **Exception Flow**: N/A.
- **Security Notes**: Never expose stack traces to the frontend.
- **Future Expansion**: Automated support ticket creation on 500 errors.

---

## 19. Unauthorized Access Flow
- **Actor**: Any User
- **Preconditions**: User attempts to access a route without correct permissions.
- **Main Flow**:
  1. Middleware detects missing or insufficient `role`.
  2. System aborts request.
  3. Redirects to a custom '403 Forbidden' page.
  4. Logs the attempt in the Audit Log.
- **Alternative Flow**: If not logged in at all, redirects to the Login page with a `callbackUrl`.
- **Exception Flow**: N/A.
- **Security Notes**: Core defense against privilege escalation.
- **Future Expansion**: IP blocking after repeated 403 attempts.

---

## 20. Session Timeout Flow
- **Actor**: Any authenticated user
- **Preconditions**: User is idle for extended period.
- **Main Flow**:
  1. JWT expiry approaches or idle timer triggers.
  2. System displays warning modal: "Session expiring in 1 minute".
  3. If ignored, system clears cookies and redirects to Login.
- **Alternative Flow**: User clicks 'Stay Logged In' (System refreshes JWT).
- **Exception Flow**: User closes browser (Session expires naturally).
- **Security Notes**: HIPAA/compliance requirement to prevent unauthorized access on unattended terminals.
- **Future Expansion**: Silent background token refresh for active users.

---

## 21. Future Multi-Hospital Workflow
- **Actor**: Super Admin / System
- **Preconditions**: Multi-tenant architecture activated.
- **Main Flow**:
  1. Super Admin creates a new Hospital Tenant.
  2. Assigns a unique `hospital_id`.
  3. Creates the first Admin for that hospital.
  4. The new Admin logs in via a custom subdomain (e.g., `branch2.adikesh.com`) and manages their isolated data.
- **Alternative Flow**: Patients search across all branches to find the earliest doctor availability.
- **Exception Flow**: Data leak across tenants (Prevented by strict Row-Level Security / `hospital_id` middleware checks).
- **Security Notes**: `hospital_id` MUST be validated on every backend request.
- **Future Expansion**: Centralized reporting for the hospital group.

---

## 22. Staff Creation & Doctor Profile Management Workflow
- **Actor**: Administrator
- **Preconditions**: Logged in as Admin.
- **Main Flow**:
  1. Admin navigates to the Admin Dashboard.
  2. Fills in the "Create Staff Member" inline form (Name, Email, Mobile, Password, Role).
  3. Clicks 'Create'.
  4. Backend creates the Firebase Auth identity via Admin SDK.
  5. Backend provisions the user record in Prisma with the selected role (`DOCTOR`, `RECEPTIONIST`, `LAB_TECH`).
  6. Admin Dashboard refreshes to show the newly created staff member in the list.
- **Alternative Flow (Doctor Portfolio)**:
  1. Admin navigates to `/admin/doctors` to enrich the doctor's public profile.
  2. Admin enters shorthand text for Qualifications (e.g. `mbbs md gen`).
  3. Admin saves the profile. The UI updates optimistically.
  4. A background task (`processDoctorProfileInBackground`) triggers a Groq LLM prompt.
  5. The LLM cleans up the shorthand to professional casing (e.g. `MBBS, MD (General)`).
  6. The background task updates the database and silently purges the Next.js cache.
- **Exception Flow**: Missing fields or duplicate email/mobile (Displays error toast/message).
- **Security Notes**: Endpoint `/api/admin/users` strictly requires `ADMIN` role. Must use Firebase Admin SDK to prevent overwriting the Admin's own client session during creation.
- **Future Expansion**: Auto-generate strong passwords and email them to the new staff member.

---

## Related Documents

- [README.md](./README.md)
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
- [REQUIREMENTS.md](./REQUIREMENTS.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DATABASE.md](./DATABASE.md)
- [API.md](./API.md)
- [UI_UX.md](./UI_UX.md)
- [TESTING.md](./TESTING.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [DECISIONS.md](./DECISIONS.md)
- [CHANGELOG.md](./CHANGELOG.md)
- [FEATURES.md](./FEATURES.md)
- [USER_FLOWS.md](./USER_FLOWS.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 1.0.1 | 2026-07-15 | AIOS | Added Staff Creation Workflow |
| 2.0.0 | 2026-07-17 | AIOS | Flow 3 rewritten: WhatsApp OTP → Firebase Email/Password. Flow 11 updated for Firebase session cookie. Flow 17 updated for cookie-based logout. |
| 2.1.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Updated Flow 1 to include the new Global Search functionality. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish, and Doctor Management Flow (Groq AI). |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
