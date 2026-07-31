---
Document: ARCHITECTURE.md
Version: 3.2.0
Status: Active Development
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-30
  Review Status: Reviewed
Next Review Date: To be defined
---

# System Architecture

## 1. Overview

The Adikesh Multispeciality Hospital platform is built on a modern, decoupled web architecture, centered around the **Next.js App Router**. It unifies both the public-facing hospital website and the secure, role-based portals for patients and staff within a single monolithic repository.

## 2. High-Level Architecture

### 2.1 Frontend Layer
- **Framework:** Next.js 14+ (React 18)
- **Styling:** Tailwind CSS combined with Shadcn UI for a consistent, accessible component library.
  - **State Management:** Server Components for data fetching. Auth state is server-side only (cookie-based), not stored in client React context. Theme is handled purely via native CSS media queries (`@media (prefers-color-scheme: dark)`).
  - **Theme:** Configured with a custom Green/Slate color palette supporting native Light/Dark modes.

### 2.2 Authentication Layer
- **Provider:** Firebase Authentication (Email/Password). All auth flows go through Firebase client SDK → `POST /api/auth/verify-firebase` → Firebase Admin SDK.
- **Session:** Firebase native session cookie (`admin.auth().createSessionCookie()`), HTTP-only, 5-day expiry. No custom JWT minting.
- **RBAC:** A non-secret `role` cookie (set alongside session cookie) is read by `middleware.ts` for route-prefix gating without a database round-trip.
- **Registration:** `POST /api/auth/register` creates the Prisma user record after Firebase creates the auth account.

### 2.3 API / Backend Layer
- **API Routes:** Next.js Route Handlers (`app/api/*`) serve as the backend layer.
- **Middleware:** Next.js edge middleware (`middleware.ts`) — reads `session` and `role` cookies only. Sync, no DB calls on the edge.
- **Active Auth Routes:** `/api/auth/verify-firebase`, `/api/auth/register`, `/api/auth/logout`.

### 2.4 Database & Storage Layer
- **Relational Database:** SQLite (local dev via `file:./dev.db`) → Turso libSQL cloud in production (`libsql://...turso.io`).
- **ORM:** Prisma with `@prisma/adapter-libsql`.
- **File Storage:** Decentralized Cloud Storage via **Storj DCS**. Uploads and downloads utilize highly secure, short-lived S3 Presigned URLs (`@aws-sdk/client-s3`) to prevent unauthorized access to medical records.
- **Schema Changes (session_003):** `firebase_uid` field added to `User` model to map Firebase Auth accounts to Prisma records.

## 3. Directory Structure

- `app/`: Next.js App Router core (pages, layouts, API routes).
- `components/ui/`: Reusable, accessible UI components (Shadcn).
- `components/layout/`: Global layout structures (Header, Footer, Nav).
- `features/`: Domain-specific UI hooks and components (e.g., `features/auth/hooks/`).
- `utils/`: Shared helpers — `cn.ts` (Tailwind merge), `db.ts` (Prisma singleton).
- `lib/firebase/`: Firebase client and Admin SDK initialization.
- `types/`: Global TypeScript definitions.

## 4. Key Architectural Decisions

1. **Server-Side Rendering (SSR) & Static Site Generation (SSG):** Public pages (`/`, `/about`) use SSG. Dashboard pages use SSR.
2. **Firebase-First Auth (ADR-003):** All authentication is delegated to Firebase. No local passwords. No custom JWT library. Firebase session cookies replace the former `jose`-based system.
3. **Ponytail Cleanup (2026-07-09):** Removed speculative DI repository/service layers, 5 dead API routes, and the `jose`/`bcrypt` dependencies. See `DECISIONS.md` ADR-004.
4. **Turso Cloud DB (2026-07-17):** Production database migrated from local SQLite to Turso cloud libSQL to support Vercel serverless. See `DECISIONS.md` ADR-005.
5. **jose Downgrade Override (2026-07-17):** NPM `overrides` added to `package.json` to force `jose@^4.15.5` preventing Turbopack `ERR_REQUIRE_ESM` crash. See `DECISIONS.md` ADR-005.
6. **Hidden Portal Architecture (2026-07-19):** Adopted "Approach A" for the Yashoda-style Header (`Header.tsx` / `MobileNav.tsx`). Public marketing UI is kept completely free of login buttons. Staff and Admins access the platform via hidden explicitly navigated routes (`/login`). To prevent public routes from leaking into the Admin Dashboard, we implemented the `HideOnAdmin.tsx` Client Component boundary, which dynamically unmounts the marketing navigation and global search elements when the user navigates into an `/admin` route. See `DECISIONS.md` ADR-008.
7. **SSG Caching & Hydration (2026-07-21):** Public marketing pages (`/`, `/doctors`, etc) are fully generated at build-time. Auth checks in the header are deferred to a client-side component (`AuthNav.tsx`) to prevent de-optimizing the entire page to dynamic rendering. Data is cached using `unstable_cache`. See `DECISIONS.md` ADR-014.
8. **In-Memory Fuzzy Search (2026-07-21):** The Global Search overlay (`/api/search`) caches the entire searchable catalog (Doctors, Departments, Services) via `unstable_cache` and performs rapid fuzzy string matching using `Fuse.js` entirely in memory, eliminating Turso database load during heavy public search traffic. See `DECISIONS.md` ADR-015.
9. **Background AI Processing via Groq (2026-07-22):** To provide perfectly formatted medical text (e.g., expanding "cardic splst" to "Cardiology Specialist") without incurring latency or rate limits, the frontend performs an instant local DB update while a fire-and-forget background worker queries the `llama-3.3-70b-versatile` model via the Groq SDK, updates the DB, and invokes `/api/revalidate` to bust the cache. See `DECISIONS.md` ADR-016.

## 5. Security Architecture

Refer to [SECURITY.md](./SECURITY.md) for in-depth details on authentication, JWTs, and authorization scopes.

## 6. Deployment Architecture

- **Hosting:** Designed for edge-network deployments (Vercel) or containerized deployment (Docker/Node.js).
- **Resilience:** All external connections (Turso Database & Firebase Auth) are wrapped in a per-isolate, in-memory **Circuit Breaker** (`lib/circuit-breaker.ts`) to strictly enforce max concurrency limits and hard timeouts, avoiding cascading failure exhaustion during degraded network states.
- **CI/CD:** Automated testing and deployment pipelines to be configured via GitHub Actions.

## Related Documents
- [README.md](./README.md)
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
- [REQUIREMENTS.md](./REQUIREMENTS.md)
- [SECURITY.md](./SECURITY.md)
- [DATABASE.md](./DATABASE.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 1.0.1 | 2026-07-08 | AIOS | Filled detailed architecture documentation |
| 2.0.0 | 2026-07-09 | AIOS | Pivot to Firebase Email Auth. Removed mock DI layers, dead API routes, jose/bcrypt. Session now uses Firebase native session cookies. |
| 2.1.0 | 2026-07-17 | AIOS | Added Turso cloud DB, firebase_uid, ADR-005/006 cross-references. |
| 2.2.0 | 2026-07-20 | AIOS | Documented N+1 database write audit and zero-batch-refactoring validation. |
| 2.3.0 | 2026-07-20 | AIOS | Added Circuit Breaker pattern wrapping Prisma DB and Firebase Auth Admin. |
| 2.4.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Added SSG Caching & Hydration (ADR-014) and In-Memory Fuzzy Search (ADR-015) to Architectural Decisions. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added Background AI Processing via Groq (ADR-016) and `/api/revalidate` cache busting. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 022 Updates**: Migrated file storage from Firebase Storage to Storj DCS using S3 presigned URLs for strict patient data security. |
