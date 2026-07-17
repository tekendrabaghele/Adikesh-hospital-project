# Phase 3 Tasks: Firebase Phone Auth Implementation

- `[x]` Install `firebase` and `firebase-admin` dependencies.
- `[x]` Create `lib/firebase/config.ts` (Client SDK) using env variables.
- `[x]` Create `lib/firebase/admin.ts` (Admin SDK) using env variables.
- `[x]` Add `firebase_uid` field to the `User` model in `schema.prisma` and push to DB.
- `[x]` Update `.env` to include Firebase placeholders.
- `[/]` Refactor `app/login/page.tsx` to use Firebase Phone Auth (`signInWithPhoneNumber`) and reCAPTCHA.
- `[ ]` Delete/Skip password logic completely (everyone uses Phone Auth).
- `[ ]` Create Next.js server actions to verify Firebase ID tokens and set secure cookies.
- `[ ]` Scaffold basic dashboards (`/admin/dashboard`, `/doctor/dashboard`, `/staff/dashboard`).
- `[ ]` Update `middleware.ts` to protect routes based on the Firebase session cookie.
