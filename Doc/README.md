---
Document: README.md
Version: 3.2.0
Status: Active Development
Owner: Tekendra Baghele
Maintainer: Tekendra Baghele
Created Date: 2026-07-07
Last Updated: 2026-07-30
Review Status: Reviewed
Next Review Date: To be defined
---

# Web Project Template

## Project Purpose

Master Template for all future development projects.

## Current Status

Active Development — Production deployed at https://source-two-gamma.vercel.app

## Folder Structure

| Folder | Description |
|--------|-------------|
| `Source/` | Next.js 16 App Router monorepo (app/, components/, lib/, prisma/) |
| `Doc/` | 14 documentation files — single source of truth |
| `ai/` | AIOS session history (sessions 001–010) |
| `Design/` | Figma assets and design references |

## Development Workflow

1. Documentation First
2. Architecture First
3. Planning First
4. Implementation Second
5. Testing Third
6. Deployment Last

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Auth:** Firebase Email/Password + Admin SDK session cookies
- **Database:** Prisma + Turso libSQL (SQLite local, Turso cloud in production)
- **Styling:** Tailwind CSS + Shadcn UI
- **AI / NLP:** Groq SDK (Llama-3.3-70b-versatile)
- **Deployment:** Vercel (`source-two-gamma.vercel.app`)

```bash
cd Source
npm install
npx prisma db push
npm run dev
# Local: http://localhost:3000
```

> **Note**: Requires `.env.local` containing Firebase keys, Turso tokens, and `GROQ_API_KEY`. See `DEPLOYMENT.md` for exact variables.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full guide. Quick deploy:
```bash
node Source/scripts/upload-env.js   # Push .env to Vercel
npx vercel --prod
```

v0.5.0 — Production live at https://source-two-gamma.vercel.app

## Future Roadmap

Phase 2: Telemedicine. Phase 3: AI symptom checker. Phase 4: WhatsApp OTP (requires Firebase Blaze plan).

## Related Documents

All core documentation is maintained in the `Doc/` directory as the single source of truth.

- [README.md](./README.md)
- [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md)
- [REQUIREMENTS.md](./REQUIREMENTS.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [DATABASE.md](./DATABASE.md)
- [API.md](./API.md)
- [UI_UX.md](./UI_UX.md)
- [TESTING.md](./TESTING.md)
- [DEPLOYMENT.md](./DEPLOYMENT.md)
- [DECISIONS.md](./DECISIONS.md)
- [CHANGELOG.md](./CHANGELOG.md)

## Change Log

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0.0 | 2026-07-07 | Tekendra Baghele | Initial Draft |
| 2.0.0 | 2026-07-17 | AIOS | Filled all placeholder sections with real project state. |
| 2.1.0 | 2026-07-21 | AIOS | **Session 018 Updates**: Dashboard polish, SSG generation, and Global search. |
| 3.0.0 | 2026-07-22 | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish, and Groq background AI variables. |
| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, `app/loading.tsx` suspense boundary, staff/patient login separation, auth page redesigns with `AnimatedPatientIllustration`. |
