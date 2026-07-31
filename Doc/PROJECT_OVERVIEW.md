---
Document: PROJECT_OVERVIEW.md
Version: 3.2.0
Status: Active Development
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# Project Overview

## Project Information

- **Project Name:** Adikesh Multispeciality Hospital Management Platform
- **Project Code:** AMH-01
- **Version:** 1.0.0
- **Status:** Active Development
- **Project Type:** Web Application (Frontend & Backend)
- **Repository:** To be defined
- **Owner:** Tekendra Baghele
- **Maintainer:** Tekendra Baghele
- **Created Date:** 2026-07-08
- **Last Updated:** 2026-07-17
- **Production URL:** https://source-two-gamma.vercel.app

## Vision

To provide a seamless, digital-first healthcare experience for patients and an efficient, robust management platform for hospital staff and doctors.

## Mission

To bridge the gap between healthcare providers and patients through modern technology, ensuring quick access to medical services, zero wait times, and comprehensive digital records.

## Problem Statement

Patients currently face long wait times, complicated appointment scheduling, and fragmented medical records. Hospital staff struggle with inefficient administrative tools, leading to operational bottlenecks.

## Proposed Solution

A unified web platform (built with Next.js) that offers a patient portal for easy appointment booking and records access, alongside specialized dashboards for doctors, receptionists, and administrators.

## Business Goals

1. Reduce average patient wait time by 40%.
2. Increase online appointment bookings by 60% within the first year.
3. Streamline hospital operations through centralized, role-based dashboards.

## Target Users

- **Patients:** Seeking medical care, booking appointments, viewing records.
- **Doctors:** Managing schedules, viewing patient history, conducting consultations.
- **Reception/Staff:** Handling walk-in appointments, managing queues, billing.
- **Administrators:** Overseeing hospital operations, managing users and departments.

## Stakeholders

- Hospital Management Board
- Medical Staff (Doctors, Nurses, Technicians)
- IT Support Team
- Patients

## Project Scope

### In Scope

- Patient Portal (Authentication via WhatsApp OTP)
- Doctor Directory & Search
- Department Listings (Cardiology, Neurology, etc.)
- Appointment Booking System
- Role-Based Access Control (RBAC) Dashboards

### Out of Scope

- Native Mobile Applications (iOS/Android)
- Complex Hardware Integration (e.g., direct MRI machine data feeds)
- Third-party Insurance processing (Phase 2)

## Success Criteria

- 99.9% application uptime.
- Successful adoption by 80% of current hospital staff.
- Patient satisfaction score of 4.5/5 for the digital booking experience.

## Functional Overview

The platform is divided into a public-facing website for general hospital information and a secure, authenticated portal for patients and staff. It features **Firebase Email/Password Authentication** for all users (patients and staff), with staff provisioned via the Admin Dashboard. Role-Based Access Control (RBAC) enforced at the middleware and API route level.

## Non Functional Goals

- **Performance:** Page load times under 2 seconds.
- **Security:** HIPAA compliance, secure JWT sessions, rate limiting.
- **Scalability:** Capable of handling 10,000+ concurrent users.
- **Maintainability:** Modular Next.js App Router architecture with strict TypeScript typing.
- **Accessibility:** WCAG 2.1 AA compliance.
- **SEO (if website):** Optimized meta tags and server-side rendering for public pages.

## Technology Stack

- **Frontend:** Next.js 16 (App Router), React, Tailwind CSS, Shadcn UI
- **Backend:** Next.js API Routes + Server Actions
- **Authentication:** Firebase Email/Password (all roles), Firebase Admin SDK for session cookies
- **Database:** Prisma + Turso libSQL (local dev: SQLite, production: Turso cloud)
- **AI / NLP:** Groq SDK (Llama-3.3-70b-versatile) for background semantic formatting
- **Deployment:** Vercel (production: source-two-gamma.vercel.app)

## Risks

- Adoption resistance from older hospital staff.
- Delays in WhatsApp API approval for OTP services.

## Assumptions

- Users have access to modern web browsers or smartphones.
- Stable internet connection is available at the hospital premises.

## Constraints

- Strict adherence to healthcare data privacy laws.
- Must support responsive design across all devices.

## Dependencies

- WhatsApp Business API
- SMS Gateway (Fallback)
- Cloud Database Provider
- Groq AI Inference Platform

## Future Roadmap

- Phase 2: Telemedicine & Video Consultations
- Phase 3: AI-driven symptom checker
- Phase 4: Integration with Wearable Health Devices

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

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 1.0.1 | 2026-07-08 | AIOS | Filled project overview details |
| 2.0.0 | 2026-07-17 | AIOS | Updated auth method, tech stack, production URL to reflect current live state |
| 2.1.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Global Search overlay (Fuse.js), SSG caching with client hydration, and Admin/Doctor Dashboard UX enhancements (DateRangeFilter, accordion details). |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish, and Groq AI integrations. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
