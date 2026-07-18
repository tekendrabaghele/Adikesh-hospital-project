---
Document: DECISIONS.md
Version: 2.0.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-09
Review Status: Reviewed
Next Review Date: To be defined
---

# Architecture Decision Records (ADRs)

## Overview

This file records every significant architectural or technology decision made during the development of the Adikesh Multispeciality Hospital platform, including the context, options considered, and the rationale chosen.

---

## ADR-001 — Use Next.js App Router
- **Date:** 2026-07-08
- **Status:** Accepted
- **Context:** Need a single framework that handles SSG public pages, SSR dashboards, and API routes without a separate Express backend.
- **Decision:** Next.js 14+ App Router.
- **Rationale:** Collocates frontend and backend, native file-based routing, built-in middleware, Vercel-native deployment.

## ADR-002 — Use Prisma + SQLite (libSQL) for Local Dev
- **Date:** 2026-07-08
- **Status:** Accepted
- **Context:** Need a database ORM. Production target is PostgreSQL/Turso.
- **Decision:** Prisma with `@prisma/adapter-libsql` pointing to a local `dev.db`.
- **Rationale:** Enables zero-config local development. Same Prisma schema targets production Turso without code changes.

## ADR-003 — Firebase Email/Password Authentication (pivot from Phone OTP)
- **Date:** 2026-07-09
- **Status:** Accepted
- **Context:** Original plan was Firebase Phone Auth (SMS OTP). Blocked by Firebase billing requirements (Blaze plan required for SMS).
- **Options considered:**
  1. Upgrade Firebase project to Blaze plan (pay-as-you-go).
  2. Pivot to Firebase Email/Password auth (free tier).
  3. Build custom OTP with a third-party SMS provider.
- **Decision:** Option 2 — Firebase Email/Password.
- **Rationale:** Free tier. Covers all use cases. Native password reset. No billing risk for development phase.

## ADR-004 — Ponytail Cleanup: Remove Mock DI Layers and jose JWTs
- **Date:** 2026-07-09
- **Status:** Accepted
- **Context:** Ponytail audit (/ponytail-audit ultra) revealed that the codebase had accumulated ~15 files of dead code: mock repository/service layers from a pre-Firebase architecture, 5 orphaned API routes, and a custom `jose`-based JWT session system.
- **Decision:** Delete all dead code. Replace `jose` session cookies with `admin.auth().createSessionCookie()` (Firebase native).
- **Rationale:**
  - Firebase `createSessionCookie()` is RS256-signed and revocable — cryptographically superior to our hand-rolled HS256 JWTs.
  - `jose`, `bcrypt`, and `@types/bcrypt` removed from dependencies.
  - Middleware simplified from async JWT verification to a synchronous cookie existence check.
  - All deleted files archived at `D:\projects\Archives\01_client_ponytail_cleanup_2026-07-09\` with per-file deletion rationale.

## ADR-005 — Force Downgrade of `jose` Dependency for Vercel
- **Date:** 2026-07-17
- **Status:** Accepted
- **Context:** Deploying to Vercel caused a 500 `ERR_REQUIRE_ESM` error because `firebase-admin` relies on `jwks-rsa`, which relies on `jose`. Version 6 of `jose` dropped CommonJS support, causing Next.js Turbopack compilation to crash on Vercel's Node runtime.
- **Decision:** Use NPM `overrides` in `package.json` to force `jose` to `^4.15.5` (the last CommonJS compatible version).
- **Rationale:** Trying to configure Next.js `serverExternalPackages` failed under Turbopack. Overriding the dependency at the NPM level is a 100% reliable fix that requires zero application code changes.

## ADR-006 — Automated Environment Variable Injection Script
- **Date:** 2026-07-17
- **Status:** Accepted
- **Context:** Vercel deployment failed on the client side because `.env` is correctly tracked in `.gitignore`, resulting in missing `NEXT_PUBLIC_FIREBASE_API_KEY`s in production.
- **Decision:** Created `scripts/upload-env.js` which uses `child_process.execSync` to pipe local `.env` values directly into the Vercel CLI (`npx vercel env add`).
- **Rationale:** Manually copy/pasting 15 Firebase and Turso keys into the Vercel Dashboard is error-prone. The script automates this securely without exposing keys in Git.

## ADR-007 — Pivot to Google OAuth for Patients
- **Date:** 2026-07-18
- **Status:** Accepted
- **Context:** The original authentication flow for patients utilized Firebase Magic Links (passwordless email). However, Magic Links caused major UX friction: React 18 Strict mode double-fire bugs, complex cross-device authentication loops (requiring `window.prompt`), and general user confusion navigating between email apps and browsers.
- **Decision:** Removed Magic Links (`sendSignInLinkToEmail`) entirely and replaced them with Google OAuth (`signInWithPopup` via `GoogleAuthProvider`).
- **Rationale:** Google Sign-In is a familiar, one-click authorization flow that bypasses email clients entirely. Furthermore, the `verify-firebase` API seamlessly hooks into this, auto-registering brand new patients into the Prisma database upon first OAuth consent. Required updating Next.js `Cross-Origin-Opener-Policy` to `same-origin-allow-popups` to prevent the popup window from being isolated.

## Related Documents

- [README.md](./README.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [CHANGELOG.md](./CHANGELOG.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 2.0.0 | 2026-07-09 | AIOS | Added ADR-001 through ADR-004 |
| 2.1.0 | 2026-07-17 | AIOS | Added ADR-005 and ADR-006 for Vercel fixes |
