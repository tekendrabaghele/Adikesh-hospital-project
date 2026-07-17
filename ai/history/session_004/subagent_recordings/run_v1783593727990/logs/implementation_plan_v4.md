# Phase 3: Firebase Phone Auth Pivot

## Goal Description
You spotted an excellent feature in Firebase! Since we are using Firebase, we can natively leverage its **Phone Authentication** provider. This completely solves our previous problem of not having an SMS API. Firebase will act as our SMS gateway and handle sending real OTPs to users. 

This means we can ditch passwords entirely for patients!

## User Review Required
> [!IMPORTANT]
> - Do you want to use **Phone Auth (SMS OTP)** for EVERYONE (Patients, Doctors, Staff, Admins), or just for Patients? *(Often, Staff/Admins prefer Email/Password so they don't have to use their personal phones for work. We can enable BOTH in Firebase).*
> - Firebase Phone Auth requires an invisible reCAPTCHA on the login screen to prevent bots from spamming your SMS quota. I will automatically implement this on the login page. Is that okay?

## Proposed Changes
### 1. Database Schema Update
- We can make `password_hash` optional or remove it entirely for patients, as they will authenticate strictly via Firebase Phone UID.

### 2. Login Interfaces
#### [MODIFY] `Source/app/login/page.tsx`
- We will rewrite the Login UI to use Firebase's `signInWithPhoneNumber` and `RecaptchaVerifier`.
- **The Flow:** User enters phone -> Invisible reCAPTCHA verifies they are human -> Firebase sends real SMS OTP -> User enters OTP -> Secure Session created.
- (We no longer need a "Forgot Password" page!)

### 3. Backend Verification
- Use Firebase Admin SDK in Next.js Server Actions to verify the Firebase token after login and create a session cookie.

## Verification Plan
- In your Firebase Console, under Phone Authentication settings, we can add a "Testing phone number" (e.g., `+91 99999 99999` with code `123456`). This allows us to test the login flow locally during development without actually spending your Firebase SMS quota!
