# Context v4 — Post-Ponytail Cleanup Architecture State

**Date:** 2026-07-09  
**Session:** 004

## Current Architecture State

### Authentication
- **Provider:** Firebase Email/Password (free tier).
- **Session:** Firebase native session cookie (`admin.auth().createSessionCookie()`), HTTP-only, 5-day expiry.
- **RBAC:** Plain (non-secret) `role` cookie read synchronously in `middleware.ts`.
- **NO** custom JWT library (`jose` uninstalled).
- **NO** local password hashing (`bcrypt` uninstalled).

### Active Source Files (Auth)
- `lib/firebase/client.ts` — Firebase client SDK init
- `lib/firebase/admin.ts` — Firebase Admin SDK init (Turbopack-compatible default import)
- `app/login/page.tsx` — Email/password login form
- `app/register/page.tsx` — New patient registration form
- `app/reset-password/page.tsx` — Firebase password reset form
- `app/api/auth/verify-firebase/route.ts` — Verifies ID token, creates session cookie
- `app/api/auth/register/route.ts` — Creates Prisma user after Firebase registration
- `app/api/auth/logout/route.ts` — Clears session and role cookies
- `middleware.ts` — Synchronous cookie gate + role-prefix RBAC

### Database
- Prisma + libSQL (SQLite, `dev.db`)
- Schema: User (with `firebase_uid`), Hospital, Appointment, Report, OtpCode

### What Was Deleted (Archived)
- `features/auth/repositories/`, `services/`, `validations/` — dead DI layer
- `features/auth/components/AuthProvider.tsx` — YAGNI client context
- 5 dead API routes: `login/`, `refresh/`, `otp/`, `verify-otp/`, `request-otp/`
- `utils/auth/jwt.ts`, `session.ts`, `hash.ts`, `otp.ts`, `cookies.ts`, `rate-limit.ts`
- Archive: `D:\projects\Archives\01_client_ponytail_cleanup_2026-07-09\`

### Next Steps
- Build role-based dashboards: `/patient/dashboard`, `/doctor/dashboard`, `/admin/dashboard`
- Build appointment booking flow
