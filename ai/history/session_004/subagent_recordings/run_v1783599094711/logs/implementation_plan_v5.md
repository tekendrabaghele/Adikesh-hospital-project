# Goal

Pivot the authentication architecture from Firebase Phone Auth (SMS OTP) to **Firebase Email/Password Auth**. This pivot bypasses the strict Google Cloud billing requirements (Blaze Plan) while still leveraging Firebase's secure enterprise-grade authentication and session management.

## User Review Required

> [!WARNING]
> Because we are switching from Phone numbers to Emails, we will need to add a "Registration" page for new patients to sign up with their Email, Password, Name, and Mobile Number (which our database still requires). 

## Open Questions

> [!IMPORTANT]
> 1. Do you want anyone to be able to register a new account on the website (e.g. self-serve patients), or do you want Admins/Staff to manually create all accounts? (I will build a self-serve Registration page for Patients by default).
> 2. Have you enabled **Email/Password** in your Firebase Console -> Build -> Authentication -> Sign-in method?

## Proposed Changes

### UI & Pages
#### [MODIFY] [app/login/page.tsx](file:///d:/projects/Clients/01_client/Source/app/login/page.tsx)
- Completely strip out `signInWithPhoneNumber`, the invisible reCAPTCHA, and the OTP input step.
- Implement standard `Email` and `Password` input fields.
- Use Firebase's `signInWithEmailAndPassword(auth, email, password)`.
- Add a link to the Register page.

#### [NEW] [app/register/page.tsx](file:///d:/projects/Clients/01_client/Source/app/register/page.tsx)
- Create a signup form for new users (Email, Password, Full Name, Mobile Number).
- Use Firebase's `createUserWithEmailAndPassword(auth, email, password)`.
- Send the registration data to a new Next.js API route to save the profile in our local Prisma database.

### Backend APIs
#### [MODIFY] [app/api/auth/verify-firebase/route.ts](file:///d:/projects/Clients/01_client/Source/app/api/auth/verify-firebase/route.ts)
- Update the verification logic to find/link the Prisma User by `email` (or `firebase_uid`) instead of `phone_number`.
- Still create the highly secure 5-day session cookie.

#### [NEW] [app/api/auth/register/route.ts](file:///d:/projects/Clients/01_client/Source/app/api/auth/register/route.ts)
- A secure backend route to safely save newly registered patients into the SQLite database.

## Verification Plan
### Manual Verification
- You will go to Firebase Console and enable Email/Password.
- We will test registering a new dummy patient via `http://localhost:3000/register`.
- We will test logging in with that new user at `http://localhost:3000/login` to ensure the session cookie works.
