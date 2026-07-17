# Ponytail Audit & Fix Plan

## User Review Required
This plan applies the ponytail-audit rules to aggressively delete dead code, speculative abstractions, and hand-rolled authentication in favor of native platform features. Please review the deletions.

## Proposed Changes

### Ponytail Audit Report
- `delete` Dead DI auth services and mock repositories. Replacement: nothing. `features/auth/services/`, `features/auth/repositories/`
- `delete` Dead pre-Firebase API routes. Replacement: nothing. `app/api/auth/login/`, `app/api/auth/refresh/`, `app/api/auth/otp/`, `app/api/auth/verify-otp/`, `app/api/auth/request-otp/`
- `native` Hand-rolled JWT generation with `jose`. Replacement: Firebase native session cookies (`admin.auth().createSessionCookie`). `utils/auth/jwt.ts`, `utils/session.ts`
- `yagni` Global React Context AuthProvider for Server-Side Auth. Replacement: Server Component cookie reads. `features/auth/components/AuthProvider.tsx`
- `delete` `jose` dependency.

net: -15 files, -1 dep possible.

---

### Features Layer
#### [DELETE] `features/auth/repositories/`
#### [DELETE] `features/auth/services/`
#### [DELETE] `features/auth/validations/`
#### [DELETE] `features/auth/components/AuthProvider.tsx`
#### [MODIFY] `app/layout.tsx` (Remove AuthProvider wrapper)

### API Layer
#### [DELETE] `app/api/auth/login/`
#### [DELETE] `app/api/auth/refresh/`
#### [DELETE] `app/api/auth/otp/`
#### [DELETE] `app/api/auth/verify-otp/`
#### [DELETE] `app/api/auth/request-otp/`
#### [MODIFY] `app/api/auth/verify-firebase/route.ts` (Use Firebase native session cookies instead of `jose` JWTs)
#### [MODIFY] `middleware.ts` (Simplify RBAC to use standard cookie validation)

### Utils
#### [DELETE] `utils/auth/jwt.ts`
#### [DELETE] `utils/session.ts`

### Dependencies
#### [MODIFY] `package.json` (Remove `jose`)

## Verification Plan
1. Delete all the directories and files listed above to remove bloat.
2. Refactor `verify-firebase` to use `admin.auth().createSessionCookie()` and set it natively.
3. Uninstall `jose` and verify the Next.js build succeeds.
4. Ensure the application is drastically simpler and requires fewer files.
