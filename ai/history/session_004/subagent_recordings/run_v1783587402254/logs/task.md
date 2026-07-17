# Phase 3 Tasks: Firebase Hybrid Authentication

- `[x]` Install `firebase` and `firebase-admin` dependencies.
- `[x]` Create `lib/firebase/config.ts` (Client SDK) using env variables.
- `[x]` Create `lib/firebase/admin.ts` (Admin SDK) using env variables.
- `[x]` Add `firebase_uid` field to the `User` model in `schema.prisma` and push to DB.
- `[x]` Update `.env` to include Firebase placeholders.
- `[ ]` Refactor `app/login/page.tsx` to use Firebase Auth `signInWithEmailAndPassword`.
- `[ ]` Create `app/forgot-password/page.tsx` using `sendPasswordResetEmail`.
- `[ ]` Create Next.js server actions to verify Firebase ID tokens and manage secure session cookies.
- `[ ]` Scaffold basic dashboards (`/admin/dashboard`, `/doctor/dashboard`, `/staff/dashboard`).
- `[ ]` Update `middleware.ts` to protect routes based on the Firebase session cookie.
