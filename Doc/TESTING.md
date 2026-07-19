---
Document: TESTING.md
Version: 2.8.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-19
Review Status: Reviewed
Next Review Date: To be defined
---

# Testing Strategy

## Overview

Testing is scoped to the Ponytail principle: one runnable check per non-trivial logic path. No frameworks, no fixtures. Node's built-in `node:test` + `node:assert/strict` covers all unit needs.

---

## Unit Tests

### Test File: `Source/test/security.test.mjs`

Run with:
```bash
node Source/test/security.test.mjs
```

**Covers** (3 passing tests):

| Test | What it validates |
|---|---|
| `validates normalized account input` | `normalizeEmail`, `normalizeMobileNumber`, `isStrongPassword`, `isStaffRole` — all trust-boundary validators |
| `accepts only real future appointment dates` | `parseFutureAppointment` rejects invalid, past, and impossible dates; accepts valid future |
| `limits repeated requests within one window` | `takeRateLimit` allows up to limit, blocks on exceed, resets after window |

**Why this is sufficient (Ponytail ultra):** All non-trivial validation and rate-limit logic lives in `lib/security.mjs`. Every Server Action (`bookAppointment`, `createWalkIn`, `uploadReport`) calls into these functions. Testing the functions once at the source covers all callers.

---

## Integration Testing

All Server Actions are integration-tested manually via the running dev server:

| Flow | Route | Verification |
|---|---|---|
| Patient registers | `/register` | Firebase account created + Prisma User row |
| Patient logs in | `/login` | Session cookie set, redirect to `/patient/dashboard` |
| Patient books appointment | `/patient/book` | `Appointment` row created with `REQUESTED` status |
| Doctor confirms/completes | `/doctor/dashboard` | Status updated, row reflects new state |
| Doctor adds note | `/doctor/dashboard` | `Report` row with `report_type='NOTE'` |
| Receptionist walk-in | `/receptionist/dashboard` | Patient upserted + `CONFIRMED` appointment created |
| Receptionist cancels | `/receptionist/dashboard` | Status set to `CANCELLED` |
| Lab uploads report | `/lab/dashboard` | `Report` row created, visible in list |
| Admin creates staff | `/admin/dashboard` | Firebase account + Prisma User row with staff role |

---

## End-to-End Testing

Not implemented. Add Playwright (`npm i -D playwright`) only when:
- Team size > 2, or
- A regression is caught that manual testing missed.

*ponytail: YAGNI until either condition triggers.*

---

## Build Verification (CI equivalent)

Run before every commit:
```bash
cd Source && npm run build
```

Validates: TypeScript compilation + all 21 routes render without error.

---

## Troubleshooting & Common Gotchas

### Firebase Rate Limiting (`auth/too-many-requests`)
Firebase Auth temporarily bans IP addresses if too many failed login attempts occur. 
**Fix:** Switch to a mobile hotspot to change IP, or create a brand new user via `seed-admin.ts` to bypass the email-specific block.

### Vercel Environment Variables Missing
If client-side Firebase SDK crashes instantly with `invalid-api-key` or similar on production, it means Vercel didn't receive the `.env` variables.
**Fix:** Run `node scripts/upload-env.js` locally to push keys to Vercel.

### Vercel Local Testing
To test Vercel production variables locally:
```bash
npx vercel env pull .env.vercel --environment=production
```

---

## Related Documents

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [REQUIREMENTS.md](./REQUIREMENTS.md)
- [DECISIONS.md](./DECISIONS.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------| 
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 2.0.0 | 2026-07-17 | AIOS | Filled full testing strategy. 3 passing unit tests. Integration test matrix for all roles. |
