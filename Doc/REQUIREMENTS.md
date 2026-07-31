---
Document: REQUIREMENTS.md
Version: 3.2.0
Status: Active Development
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# Requirements Specification

## 1. Introduction

This document details the functional and non-functional requirements for the Adikesh Multispeciality Hospital Management Platform.

## 2. Functional Requirements

### 2.1 Patient Portal
- **FR-1:** The system shall allow staff to authenticate using Firebase Email/Password, and patients to authenticate via Google OAuth Sign-In or Firebase Email/Password (ADR-007 pivot from Magic Links).
- **FR-2:** The system shall allow patients to search for doctors by specialty, name, or availability.
- **FR-3:** The system shall allow authenticated patients to book, reschedule, or cancel appointments.
- **FR-4:** The system shall provide a dashboard for patients to view past and upcoming appointments, prescriptions, and lab reports.

### 2.2 Doctor Dashboard
- **FR-5:** The system shall allow doctors to log in securely using credentials.
- **FR-6:** The system shall allow doctors to view their daily appointment schedules.
- **FR-7:** The system shall allow doctors to access a patient's medical history during a consultation.
- **FR-8:** The system shall allow doctors to input prescriptions and notes digitally.

### 2.3 Reception/Admin Dashboard
- **FR-9:** The system shall allow receptionists to manage the daily queue and walk-in appointments.
- **FR-10:** The system shall provide administrators with a dashboard to manage users (doctors, staff), departments, and system settings.

### 2.4 Notifications
- **FR-11:** The system shall send WhatsApp and SMS notifications for appointment confirmations, reminders, and cancellations.

## 3. Non-Functional Requirements

### 3.1 Performance
- **NFR-1:** The website and patient portal shall load in under 2 seconds on a standard 4G connection. Public marketing pages (`/`, `/doctors`) must be Statically Site Generated (SSG) to ensure instant initial load.
- **NFR-2:** API responses must be returned within 200ms. High-frequency public reads (like Search) should bypass the database and operate in-memory where possible.
- **NFR-3:** Any computationally heavy AI or NLP processing (such as doctor profile text formatting) must be offloaded to background workers (`Promise.resolve().then()`) rather than blocking the main HTTP request thread, ensuring zero-lag saves for administrators.

### 3.2 Scalability
- **NFR-4:** The platform must support up to 1,000 concurrent users (patients/staff).
- **NFR-5:** The database architecture must be scalable horizontally to accommodate 10+ years of medical records.

### 3.3 Security & Compliance
- **NFR-6:** The system must comply with local data protection and healthcare data privacy standards (e.g. HIPAA equivalents).
- **NFR-7:** All data in transit must be encrypted using TLS 1.3.
- **NFR-8:** All passwords (staff/admin) must be hashed and managed via Firebase Authentication.
- **NFR-9:** Sessions must utilize secure, HTTP-only Firebase session cookies.

### 3.4 Usability
- **NFR-10:** The UI must be fully responsive, supporting mobile, tablet, and desktop views.
- **NFR-11:** The interface must support Dark Mode and Light Mode seamlessly.
- **NFR-12:** The application must meet WCAG 2.1 AA accessibility guidelines.

## 4. Integration Requirements
- **IR-1:** Integration with WhatsApp Business API for OTP delivery (Future Phase).
- **IR-2:** Integration with a Cloud Storage provider (Storj DCS) for secure, decentralized medical lab report storage via S3 presigned URLs.

## Related Documents
- [README.md](./README.md)
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [SECURITY.md](./SECURITY.md)
- [USER_FLOWS.md](./USER_FLOWS.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 1.0.1 | 2026-07-08 | AIOS | Filled detailed requirements |
| 1.0.2 | 2026-07-15 | AIOS | Updated NFR-7/8 to Firebase auth |
| 1.1.0 | 2026-07-17 | AIOS | FR-1 updated: WhatsApp OTP replaced by Firebase Email/Password (ADR-003) |
| 1.1.1 | 2026-07-18 | AIOS | FR-1 updated: Magic Links replaced by Google OAuth for Patients (ADR-007) |
| 1.1.2 | 2026-07-21 | AIOS | **Session 018 Updates**: Updated NFR-1 and NFR-2 to enforce SSG and in-memory caching for public performance. |
| 2.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish, and AI zero-lag save (NFR-3). |
| 2.1.0 | 2026-07-29 | AIOS | **Session 022 Updates**: Updated IR-2 to Storj DCS for secure medical data compliance. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
