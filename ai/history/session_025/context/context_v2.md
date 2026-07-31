# Current Context - Session 025

## Active Changes
- Patient Registration has been vastly simplified. We removed the "Full Name" and "Mobile Number" inputs from `/register`, only requiring Email and Password.
- Added a mandatory Profile Completion flow (`/profile`) which captures Name, Mobile Number (10-digits), Gender, and Age.
- Modified the Prisma Schema: `name` and `mobile_number` on `User` are now optional `String?`. Added `gender` and `age` fields.
- Pushed schema changes to SQLite and Turso production via custom script (`migrate-user-turso.ts`).
- Booking flow (`/book`) now strictly checks if profile is completed and redirects to `/profile` if incomplete.

## Known Constraints
- The `User` table uses a unique constraint `@@unique([hospital_id, mobile_number])`. Since SQLite treats `NULL` as distinct, making `mobile_number` nullable allows multiple users with no mobile number to register.
- Firebase Auth remains the source of truth for auth, while Prisma handles application logic. Google sign-in works correctly and no longer crashes during Prisma sync.
- The Turso DB migration script (`migrate-turso.ts`) must be used for future Prisma structural changes until driver adapters support `db push` on remote.

## Upcoming
- Testing the new Profile flow.
- Proceeding to user's next request regarding dashboard fixes.
