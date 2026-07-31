---
Document: UI_UX.md
Version: 2.9.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: 2026-07-21
Review Status: Reviewed
Next Review Date: To be defined
---

# UI/UX Guidelines & Blueprint

## Overview

Complete UI/UX blueprint and navigation architecture for the Adikesh Multispeciality Hospital Management Platform. The design supports multiple themes (Light/Dark) and multiple languages (English, Hindi, Marathi).

## Screen Inventory

### Public Website
- **Home**: Complete landing page redesign featuring:
  - **Hero Area**: Deep teal background with dot pattern, dynamic copy ("Advanced Healing, Compassionate Care"), and Floating OPD Token status.
  - **Stats Banner**: Floating white card showing key metrics (65+ Doctors, 250+ Beds, etc.).
  - **Patient Services Grid**: 4 key service access points (Book OPD, Ambulance, Lab Tests, Health Checkups).
  - **Expert Clinical Team**: Carousel/Grid of detailed doctor profiles with "Book Appointment" CTA.
  - **Centers of Excellence**: Large image cards for top departments.
  - **Preventive Healthcare Packages**: Pricing-style cards for comprehensive health checkups.
  - **FAQ Section**: Accordion for quick help regarding booking and services.
- **About**: Hospital history, vision, mission, and leadership.
- **Doctors**: Directory of doctors with search and filter capabilities.
- **Departments**: List of medical departments and specialties.
- **Services**: Medical and non-medical services offered.
- **Diagnostics**: Laboratory and imaging services information.
- **Gallery**: Photos and videos of hospital infrastructure.
- **Careers**: Job openings and application forms.
- **Contact**: Address, map, and contact form.
- **Emergency**: 24/7 emergency contact details and immediate actions.
- **Book Appointment**: Public-facing appointment scheduling interface, specifically featuring a 3-step clean modal flow (Select Doctor -> Select Slot -> Patient Details).

### Authenticated Portals

#### Patient
- **Login**: Redesigned two-column Patient Portal (`/login`) featuring Google/Facebook social OAuth and Firebase Email/Password sign-in, with "Forgot Password?" functionality.
- **Dashboard**: Overview of upcoming appointments and recent reports.
- **Profile**: Personal details and medical history.
- **My Appointments**: Past and upcoming appointments with rescheduling options.
- **My Reports**: Access to view and download lab/medical reports.
- **Notifications**: Alerts for appointment confirmations, report readiness, etc.
- **Settings**: Language preferences (English, Hindi, Marathi), theme preferences.

#### Reception
- **Dashboard**: Daily summary of appointments and hospital occupancy.
- **Patient Registration**: Form to register new patients.
- **Appointment Management**: Global view to book, reschedule, or cancel appointments.
- **Walk-in Patients**: Queue management for unscheduled visits.

#### Doctor
- **Dashboard**: Today's schedule and critical alerts.
- **Today's Patients**: List of patients for the current day.
- **Patient Details**: In-depth view of medical history and past visits.
- **Reports**: View patient diagnostic reports.
- **Notes**: Interface to add consultation notes and prescriptions.

#### Lab Technician
- **Dashboard**: Summary of pending and completed tests.
- **Upload Reports**: Interface to upload PDF reports securely.
- **Report History**: Archive of all processed and uploaded reports.

#### Admin
- **Dashboard**: High-level hospital statistics and system health.
- **Doctors**: Manage doctor profiles and schedules.
- **Staff**: Manage roles and permissions for Receptionists, Lab Techs, etc.
- **Departments**: Add/Edit/Remove departments.
- **Services**: Manage hospital services.
- **Reports**: Global view of diagnostics operations.
- **Appointments**: Global audit of scheduling.
- **Patients**: Full patient database access.
- **Notifications**: Send system-wide or targeted alerts.
- **Website Content**: CMS for the public website.
- **Settings**: Global hospital configurations.

## Navigation Architecture

- **Header (Three-Tiered Design)**: 
  - **Tier 1 (Top Utility Bar)**: Dark teal background containing Emergency helpline, OPD timings, Accreditations, AI Symptom Assistant, and Patient Login.
  - **Tier 2 (Main Action Bar)**: White background containing Logo, Centralized Global Search bar, Emergency 24x7 button, and Book Appointment CTA.
  - **Tier 3 (Main Navigation Bar)**: White background containing navigation links (Home, Find Doctors, Specialties, etc.) and right-aligned 24/7 Helpline.
  - **Hidden Portal Logic**: The public header utilizes the dedicated Patient Login in the top bar. Staff access the portal via a dedicated hidden `/staff/login` route.
- **Footer (Four-Column Dark Navy Layout)**: 
  - **Column 1**: Brand logo, description, accreditations, social links.
  - **Column 2 & 3**: Quick Navigation and Centers of Excellence (bulleted lists).
  - **Column 4**: Contact & Emergency box with a dark-red highlighted 24x7 Casualty number and hospital contact details.
  - **Bottom Bar**: Copyright and legal policies separated by a solid teal border.
- **Sidebar Navigation**: Role-specific collapsible menu for authenticated dashboards (Patient, Reception, Doctor, Lab Tech, Admin).
- **Mobile Navigation**: Hamburger menu for public site; Bottom tab bar or off-canvas menu for dashboards.
- **Breadcrumbs**: Hierarchical trail provided on all nested pages to improve navigation.

## Global Components

- **Cards**: Used for doctor profiles, dashboard stats, and service highlights.
- **Tables**: Used for lists of appointments, patients, and reports with pagination, sorting, and filtering.
- **Forms**: Standardized inputs, dropdowns, and date pickers for registration, booking, and settings.
- **Modals**: Used for quick actions (e.g., booking confirmation, uploading reports, quick view).
- **Alerts**: In-page contextual messages for important information.
- **Toasts**: Non-blocking notifications for success/error feedback (e.g., "Report Uploaded").
- **Search**: Global search in header triggers a full-screen, Yashoda-style glassmorphism overlay using `Fuse.js` for instant, fuzzy categorised results (Doctors, Specialities, Procedures). Context-specific search within tables.

## Design Tokens & Centralization

To ensure perfect Light/Dark mode transitions and maintain a consistent aesthetic, all colors and common container classes are centralized in `lib/ui.ts` and `globals.css`. 
- **Colors**: Never use hardcoded colors (e.g., `text-green-500`, `bg-slate-50`). Always use theme-aware tokens: `primary`, `secondary`, `destructive`, `muted`, `accent`, `background`, `foreground`, `card`, `border`.
- **Glass Effect**: The `glass` class (`backdrop-blur`) is strictly reserved for elements that overlay rich photography (e.g., hero banners) or the **Global Search Overlay**. It must never be used on standard cards or forms, which use solid `bg-card` to prevent muddy contrast issues in varying themes.
- **External UI Frameworks & SVGs**: Do not mix external design tokens (e.g., custom background colors, non-system SVGs) into the existing Shadcn architecture. External frameworks often conflict with internal CSS variables, leading to a fragmented, inconsistent "mixed" user interface. Always utilize internal Lucide React icons and existing UI library components.

## Animations & Interactions

We use `framer-motion` for standardized, reusable animations across the site to provide a premium feel (inspired by Originkit).

- **`<ScrollReveal>`**: Wrapper component that animates its children when they enter the viewport.
  - **Props**: `delay` (number, staggers the animation), `direction` ("up" | "down" | "left" | "right").
  - **Usage**: Used for Cards (Departments, Services, Stats) to create a cascading fade-up waterfall effect on scroll.
- **`<TextReveal>`**: Text component that splits a string and reveals it word-by-word with a spring animation.
  - **Props**: `segments` (array of `{ text: string, className?: string }` objects), `delay` (number).
  - **Usage**: Used for primary Hero Headings to give a sophisticated "Text Reveal Wall" effect.
- **`<ShinyButton>`**: A wrapper around the standard `<Button>` that adds an animated sweeping gradient shine on hover.
  - **Props**: Inherits standard ButtonProps.
  - **Usage**: Reserved for the most important primary CTAs (e.g., "Book Appointment") to draw the user's eye.
- **Dashboard Accordions**: Lists of entities (Patients, Appointments) utilize smooth slide-down accordion panes to reveal dense details inline, avoiding jarring page navigations.
- **Unified Filtering**: Dashboard controls consolidate complex tools into single visual entities (e.g., merging the Fast Search bar with a toggleable Date Range Filter dropdown) to maximize screen real estate and reduce cognitive load.

- **Optimistic UI Updates**: 
  - High-frequency dashboard interactions (such as changing an appointment status, canceling an appointment, or checking in a walk-in) must never show a blocking loading state that prevents immediate visual feedback.
  - Instead, use React's `useOptimistic` hook paired with server actions to instantly update the UI (e.g., immediately swapping a status badge) while the request resolves in the background. Forms triggering these actions must pass `disableOnSubmit={false}` to `<ClientForm>` so the UI does not aggressively dim or disable itself during the optimistic phase.
- **Zero-Latency Saves (Background Workers)**:
  - Complex administrative actions (like saving a Doctor Profile that requires AI semantic processing) must return instantly to the UI. Do not block the request while the AI processes data. Use `Promise.resolve().then(...)` to run the formatting job and cache-invalidation entirely in the background.

## System States

- **Empty States**: Friendly graphics and actionable text when a table or list has no data (e.g., "No appointments today", "Search for a patient").
- **Loading States**: Skeleton screens during initial data fetching, and a Global Suspense Loading overlay (`app/loading.tsx`) featuring the centralized, continuously animated `<Logo />` to elegantly mask heavy page transitions.
- **Error Pages**: Custom 404 (Not Found), 403 (Forbidden), and 500 (Server Error) pages matching the hospital branding.
- **Success Screens**: Full-page or modal confirmations after critical actions like booking an appointment or registering a patient.

## Accessibility & Support

- **Responsive Design**: Mobile-first approach, fully responsive across smartphones, tablets, and desktops.
- **Themes**: Full support for Dark Mode and Light Mode (via native CSS `@media` queries).
- **Languages (i18n)**: English (Default), Hindi, Marathi.
- **Screen Reader Support**: All interactive elements (e.g., buttons, select dropdowns, search forms) include explicit `aria-label` or visible label text for WCAG compliance.
- **Motion Preferences**: Global CSS respects the OS-level `@media (prefers-reduced-motion: reduce)` rule, which safely disables animations for users with vestibular disorders.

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
| 1.1.0 | 2026-07-08 | Tekendra Baghele | Added UI/UX blueprint and screen inventory |
| 2.0.0 | 2026-07-17 | AIOS | Fixed placeholder date. Updated Patient Login screen from WhatsApp OTP to Firebase Email/Password. |
| 2.1.0 | 2026-07-18 | AIOS | Added Design Tokens & Centralization rules after completing full UI audit. |
| 2.8.0 | 2026-07-19 | AIOS | Added Hero Section aesthetic overhaul, interactive search form, and floating badge animations. |
| 2.9.0 | 2026-07-19 | AIOS | Hero UI overhaul, dynamic booking pre-fill, accessibility audit (WCAG screen reader compliance). |
| 2.10.0 | 2026-07-21 | AIOS | Added Optimistic UI Updates interaction guidelines enforcing `useOptimistic`. |
| 2.11.0 | 2026-07-21 | AIOS | **Session 018**: Global Search overlay specs, dashboard filtering, accordion details. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019**: Admin Patient Drilldown, Doctor Management multi-tab forms, public profiles, zero-latency save constraints. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |

