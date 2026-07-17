# Phase 3: Firebase Architecture Pivot

## Goal Description
The architecture is pivoting significantly based on your feedback. To avoid dummy/mock implementations for password resets and OTPs, we will integrate **Firebase**. Firebase provides production-ready Authentication (including built-in Password Resets, Email Verification, and SMS OTPs) and real-time database capabilities.

## User Review Required
> [!IMPORTANT]
> You mentioned using Firebase as the "real database". This presents two distinct architectural paths. **Please explicitly tell me which path you prefer:**
> 
> **Option A: Firebase for Authentication ONLY (Hybrid Approach - Recommended)**
> We use Firebase Auth to handle Login, Registration, and Password Resets. However, we keep our existing SQLite/Prisma database for structured data (Appointments, Hospitals, Reports). We just link the Firebase `uid` to our existing `User` table.
> *Pros:* Keeps our complex relational database intact; much faster to build right now.
> 
> **Option B: Firebase for EVERYTHING (Full Migration)**
> We completely delete Prisma and SQLite, and migrate the entire application structure (Hospitals, Appointments, Users, Reports) to **Firestore** (Firebase's NoSQL database). 
> *Pros:* Everything is in one ecosystem; real-time database capabilities natively.
> *Cons:* Requires rewriting our entire database schema to NoSQL, which will take significant time.

## Proposed Changes (Assuming Option A initially, but adaptable to B)

### 1. Firebase Configuration
#### [NEW] `Source/lib/firebase/config.ts`
- Initialize the client-side Firebase SDK.
#### [NEW] `Source/lib/firebase/admin.ts`
- Initialize the Firebase Admin SDK for secure Next.js server-side verification.

### 2. Dependency Updates
#### [MODIFY] `package.json`
- Install `firebase` and `firebase-admin`.

### 3. Authentication Flow Update
#### [MODIFY] Login & Registration Pages
- Update UI to trigger Firebase Auth (`signInWithEmailAndPassword`, `sendPasswordResetEmail`).
- Next.js server actions will verify the Firebase ID token and establish a secure session cookie.

## Open Questions
1. Please confirm if you want **Option A** (Hybrid) or **Option B** (Full Firebase).
2. You will need to create a Firebase Project at [console.firebase.google.com](https://console.firebase.google.com/), enable **Email/Password Authentication**, and provide me with the config keys. Have you created the project yet?
