# Phase 3 Tasks: Firebase Email/Password Auth

- `[x]` Refactor `app/login/page.tsx`
  - Remove Phone Auth logic
  - Add Email and Password fields
  - Integrate `signInWithEmailAndPassword`
  - Add "Forgot Password" and "Register" links
- `[x]` Create `app/register/page.tsx`
  - Create signup form (Email, Password, Name, Mobile)
  - Integrate `createUserWithEmailAndPassword`
  - Call backend API to save Prisma profile
- `[x]` Create `app/reset-password/page.tsx`
  - Form to enter email address
  - Integrate `sendPasswordResetEmail`
- `[x]` Create `/api/auth/register/route.ts`
  - Securely create patient record in Prisma database
- `[x]` Refactor `/api/auth/verify-firebase/route.ts`
  - Extract email from Firebase token
  - Link/Find Prisma user by email
  - Create secure session cookie
