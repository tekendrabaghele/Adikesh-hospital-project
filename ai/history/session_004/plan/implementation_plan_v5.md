# Implementation Plan v5 — Ponytail Audit Cleanup

## Date
2026-07-09

## Goal
Run a full ponytail-audit (ultra mode) across the Source codebase and apply all fixes — deleting dead code, removing hand-rolled JWTs, and replacing them with Firebase native session cookies.

## Audit Findings

| Tag | Finding | Location |
|-----|---------|----------|
| `delete` | Dead mock DI auth layer (repositories, services, validations) from pre-Firebase architecture | `features/auth/repositories/`, `services/`, `validations/` |
| `delete` | YAGNI React Context AuthProvider — not needed in Next.js App Router | `features/auth/components/AuthProvider.tsx` |
| `delete` | 5 dead API routes for manual OTP + staff login | `app/api/auth/login/`, `refresh/`, `otp/`, `verify-otp/`, `request-otp/` |
| `native` | Hand-rolled jose JWT minting — Firebase Admin provides `createSessionCookie()` | `utils/auth/jwt.ts`, `utils/session.ts` |
| `delete` | Dead util helpers with zero callers | `utils/auth/hash.ts`, `otp.ts`, `cookies.ts`, `rate-limit.ts` |

**net: -15 files, -3 deps (jose, bcrypt, @types/bcrypt)**

## Execution Plan

1. **Archive** — Copy all items to `D:\projects\Archives\01_client_ponytail_cleanup_2026-07-09\` with a self-documenting `README.md` per item.
2. **Delete** — Remove all archived items from `Source/`.
3. **Refactor `verify-firebase/route.ts`** — Replace `jose` JWTs with `admin.auth().createSessionCookie()`.
4. **Simplify `middleware.ts`** — Remove `verifyToken` import. Gate on `session` cookie existence only.
5. **Fix `app/layout.tsx`** — Remove dead `AuthProvider` import and wrapper.
6. **Uninstall** — `npm uninstall jose bcrypt @types/bcrypt`
7. **Update Docs** — `Doc/ARCHITECTURE.md`, `Doc/DECISIONS.md`, `Doc/CHANGELOG.md`, `Doc/API.md`

## Verification
- Dev server restarts without TypeScript errors.
- Login flow still works end-to-end.
