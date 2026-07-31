---
Document: TESTING.md
Version: 3.2.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# Testing Strategy

## Overview

Testing is scoped to the Ponytail principle: one runnable check per non-trivial logic path. No frameworks, no fixtures. Node's built-in `node:test` + `node:assert/strict` covers all unit needs.

---

## Static Analysis

### React Doctor
We use React Doctor for static analysis to enforce performance, correctness, and security rules across React components and server endpoints.

Run the scanner:
```bash
npx react-doctor@latest
```

**Configuration:**
The `doctor.config.json` file explicitly ignores the `.next/**` build directory to prevent false positive security warnings (e.g., BaaS authority map) triggered by SDK internals bundled into chunks.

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

## Infrastructure & Network Testing

### API & Payload Compression
**Test Objective**: Verify payload compression (`gzip` / `br`) is active and avoid double-compression issues.
**Methodology (Manual Test):**
1. Spin up the Next.js production server locally (`npm run build && npm run start`).
2. Run standard diagnostic HTTP probes against endpoints:
   ```bash
   curl -v -H "Accept-Encoding: gzip, deflate, br" http://localhost:3000/
   curl -v -H "Accept-Encoding: gzip, deflate, br" http://localhost:3000/api/admin/users
   ```
**Findings**:
- **Pages**: Returns `< Content-Encoding: gzip` correctly due to `next.config.ts` default `compress: true`.
- **API Routes**: Return raw chunked payloads natively in local Node servers, confirming no app-level double-compression. 
- **Resolution**: Because the app targets Vercel Edge Serverless, Vercel dynamically handles Brotli (`br`) and Gzip on the Edge proxy layer automatically without application-level dependencies, preserving CPU and strictly following Ponytail/YAGNI principles.

### Database Bulk Writes Audit
**Test Objective**: Detect and refactor N+1 write operations (individual `INSERT` or `UPDATE` iterations) into single batched transaction blocks to minimize database round trips and locking.
**Methodology (Manual Code Audit):**
- Performed exhaustive scanning via RegEx and `grep` targeting potential iterative loops (`for`, `forEach`, `Promise.all`, `map`) enveloping Prisma `.create()` or `.update()` mutations.
**Findings**:
- **Audit results**: Zero instances of un-batched bulk operations. The only feature operating across multiple entities simultaneously is the initialization script (`seed-admin.ts`), which properly leverages Prisma’s native, optimized `updateMany()` batched operation out-of-the-box.
- **Resolution**: Due to strict adherence to YAGNI (You Aren't Gonna Need It) principles, no architectural transaction chunking or refactoring was applied, as the application strictly processes single-object, discrete workflows.

### AI Integration Testing
**Test Objective**: Verify that the Groq LLM (Llama-3) is responding correctly and interpreting the prompt instructions for semantic formatting.
**Methodology (Manual Test):**
1. Run the local tester script:
   ```bash
   node Source/test_groq.js
   ```
2. Check the output for correct capitalization and parenthesis usage (e.g. converting `mbbs ms ent` to `MBBS MS (ENT)`).
3. If this fails, check `.env.local` for the `GROQ_API_KEY` and verify model availability.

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
| 2.1.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Dashboard polish and SSG generation. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish, and Groq manual test script. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
