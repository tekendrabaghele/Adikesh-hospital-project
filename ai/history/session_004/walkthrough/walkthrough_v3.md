# Walkthrough v3 — Firebase Email Auth + Ponytail Cleanup

**Date:** 2026-07-09  
**Session:** 004

## What Was Built / Changed

### Phase 3: Firebase Email/Password Auth
Pivoted from Firebase Phone Auth (blocked by billing) to Email/Password. Implemented:
- `app/login/page.tsx` — Email + password sign-in with `signInWithEmailAndPassword`
- `app/register/page.tsx` — Full registration form (name, email, mobile, password, hospital ID)
- `app/reset-password/page.tsx` — Firebase `sendPasswordResetEmail()` flow
- `app/api/auth/register/route.ts` — Backend creates Prisma user after Firebase account creation
- `app/api/auth/verify-firebase/route.ts` — Verifies Firebase ID token → creates native session cookie → sets role cookie → returns redirect URL

### Prisma Schema Update
- Added `firebase_uid String?` field to `User` model
- Ran `npx prisma db push` to sync schema to `dev.db`

### Firebase Admin Fix
- Fixed Turbopack CommonJS interop bug in `lib/firebase/admin.ts` — changed `import * as admin` to `import admin` with a dynamic default unwrap

### Ponytail Cleanup (ADR-004)
- Ran `/ponytail-audit ultra` across the codebase
- Archived and deleted 15 files of dead code to `D:\projects\Archives\01_client_ponytail_cleanup_2026-07-09\`
- Replaced hand-rolled `jose` JWTs with `admin.auth().createSessionCookie()`
- Simplified `middleware.ts` to a synchronous cookie check
- Removed 3 npm packages: `jose`, `bcrypt`, `@types/bcrypt`

## Files Modified
| File | Change |
|------|--------|
| `app/login/page.tsx` | Rebuilt for email/password auth |
| `app/register/page.tsx` | New — patient self-registration |
| `app/reset-password/page.tsx` | New — password reset via Firebase |
| `app/api/auth/register/route.ts` | New — Prisma user creation |
| `app/api/auth/verify-firebase/route.ts` | Refactored to use `createSessionCookie` |
| `middleware.ts` | Simplified — cookie check only |
| `app/layout.tsx` | Removed dead AuthProvider wrapper |
| `lib/firebase/admin.ts` | Fixed Turbopack interop |
| `Doc/ARCHITECTURE.md` | v2.0.0 — Firebase-first arch |
| `Doc/DECISIONS.md` | ADR-001 to ADR-004 filled |
| `Doc/CHANGELOG.md` | Full changelog entries |
| `Doc/API.md` | Updated auth endpoints |

## Validation Status
- ✅ Registration: User can create account (tested manually)
- ✅ Login: Email/password sign-in works
- ✅ Password Reset: Reset email sent via Firebase
- ✅ Middleware: Protected routes redirect unauthenticated users to `/login`
- ✅ TypeScript: No compilation errors on deleted files
