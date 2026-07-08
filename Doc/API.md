---
Document: API.md
Version: 1.1.0
Status: Draft
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: Today
Review Status: Pending
Next Review Date: To be defined
---

# API Documentation

## Overview

The API will be built using Next.js Route Handlers. It follows RESTful principles and is designed to serve both the public website and the authenticated dashboards. All endpoints inherently respect the multi-tenant architecture by resolving the target `hospital_id` either via public URL parameters or authenticated user claims.

## Authentication

- **Method**: JWT via secure, HTTP-only cookies.
- **Patient Login**: WhatsApp OTP validation.
- **Staff Login**: Standard credentials or SSO.
- **Headers**: CSRF tokens where applicable.

## API Planning & Endpoints

### Public Endpoints (No Auth Required)
- `GET /api/v1/hospitals/:id/info` - Fetch hospital details, gallery, and contact info.
- `GET /api/v1/hospitals/:id/services` - List available services.
- `GET /api/v1/hospitals/:id/departments` - List departments.
- `GET /api/v1/hospitals/:id/doctors` - List doctors and their profiles.
- `GET /api/v1/hospitals/:id/announcements` - Fetch latest announcements.

### Authentication Endpoints
- `POST /api/v1/auth/patient/request-otp` - Initiates WhatsApp OTP for the provided mobile number.
- `POST /api/v1/auth/patient/verify-otp` - Validates OTP and sets JWT cookie.
- `POST /api/v1/auth/staff/login` - Staff credential login.
- `POST /api/v1/auth/logout` - Clears authentication cookies.

### Patient Endpoints (Requires Patient Role)
- `GET /api/v1/patient/appointments` - List patient's appointments.
- `POST /api/v1/patient/appointments` - Book a new appointment.
- `GET /api/v1/patient/reports` - List available lab/medical reports.
- `GET /api/v1/patient/reports/:id/download` - Generate secure signed URL for report download.

### Staff Endpoints (Requires Staff Roles)
- `GET /api/v1/staff/appointments` - View hospital-wide appointments (Receptionist/Admin).
- `PUT /api/v1/staff/appointments/:id/status` - Update appointment status (Receptionist/Doctor).
- `POST /api/v1/staff/reports` - Upload a patient report (Lab Technician).
- `GET /api/v1/staff/patients` - List registered patients (Receptionist/Doctor).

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
| 1.0.0 | 2026-07-07 | Tekendra Baghele | Initial Draft |
| 1.1.0 | Today | Tekendra Baghele | Added API planning for Adikesh Multispeciality Hospital |
