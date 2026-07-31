---
Document: DEPLOYMENT.md
Version: 3.2.0
Status: Active
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-08
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# Deployment Strategy

## Overview

The application is a Next.js 16 monorepo (`Source/`). It targets Vercel for production hosting and a Turso (libSQL) cloud database. All secrets are managed via environment variables — never committed to git.

---

## Environments

| Environment | Purpose | Database | URL |
|---|---|---|---|
| Local Dev | Development | `file:./dev.db` (SQLite) | `http://localhost:3000` |
| Production | Live | Turso cloud libSQL | Vercel-assigned domain |

---

## Pre-Deployment Checklist

### 1. Environment Variables
Copy `Source/.env.example` → `Source/.env.local` (never commit `.env.local`).

Required vars:

```env
# Database — use Turso cloud URL in production
DATABASE_URL="libsql://your-db.turso.io"
DATABASE_AUTH_TOKEN="your-turso-token"

# Firebase Web SDK
NEXT_PUBLIC_FIREBASE_API_KEY=""
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
NEXT_PUBLIC_FIREBASE_PROJECT_ID=""
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=""
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=""
NEXT_PUBLIC_FIREBASE_APP_ID=""

# Firebase Admin SDK
FIREBASE_PROJECT_ID=""
FIREBASE_CLIENT_EMAIL=""
FIREBASE_PRIVATE_KEY=""   # Include the full PEM with \n newlines

# AI Processing (Medical NLP)
GROQ_API_KEY=""
```

### 2. Database Migration
```bash
cd Source
npx prisma db push   # Pushes schema to Turso (no migration files needed with db push)
```

### 3. Seed Admin User
```bash
cd Source
npx ts-node --esm scripts/seed-admin.ts
```

### 4. Build Verification
```bash
cd Source && npm run build
# Expect: ✓ Compiled successfully — 0 errors
# Expect: SSG pages (○) generated for /, /doctors, /departments, /services, /announcements
```

### 5. Unit Tests
```bash
node Source/test/security.test.mjs
# Expect: 3 pass, 0 fail
```

---

## Deployment to Vercel

```bash
# One-time setup
npm i -g vercel
cd Source && vercel link

# Upload Environment Variables (Mandatory)
# Since .env is in .gitignore, Vercel will not have Firebase keys. Run:
node scripts/upload-env.js

# Deploy
vercel --prod
```

> **Root directory**: Set to `Source` in Vercel project settings.

---

## CI/CD Pipeline (GitHub Actions)

Minimal pipeline — triggers on `push` to `master`:

```yaml
# .github/workflows/deploy.yml
name: Build & Deploy
on:
  push:
    branches: [master]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: cd Source && npm ci
      - run: node Source/test/security.test.mjs
      - run: cd Source && npm run build
      - run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

*ponytail: Add test coverage, staging environment, and Slack alerts only when the team grows or a production incident demands it.*

---

## Rollback Plan

Vercel keeps all previous deployments. Roll back via:
1. Vercel Dashboard → Deployments → select previous build → **Promote to Production**
2. Or: `vercel rollback` CLI command.

Database rollback: Turso supports point-in-time restore. Use `turso db restore <db-name>` for data-level rollback.

---

## Related Documents

- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DECISIONS.md](./DECISIONS.md)
- [TESTING.md](./TESTING.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|---------|---------| 
| 1.0.0 | 2026-07-08 | Tekendra Baghele | Initial Draft |
| 2.0.0 | 2026-07-17 | AIOS | Filled full deployment guide: Vercel, Turso, env vars, CI/CD, rollback. |
| 2.1.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Added SSG expected output to Build Verification checklist. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added `GROQ_API_KEY` to required environment variables. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
