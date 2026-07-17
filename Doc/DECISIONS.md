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

## Related Documents

- [README.md](./README.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [CHANGELOG.md](./CHANGELOG.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------|
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 2.0.0 | 2026-07-09 | AIOS | Added ADR-001 through ADR-004 |
