# Adikesh Multispeciality Hospital - Phase 2 Walkthrough

I have successfully completed Phase 2: Database Setup & Authentication according to our approved plan. 

## Changes Made

### 1. Database Configuration (Prisma & SQLite)
- Initialized Prisma 7.8.0 and configured it to use a zero-setup **SQLite database** (`dev.db`).
- Defined the complete multi-tenant schema in `schema.prisma`, including models for: `Hospital`, `User`, `Department`, `Service`, `Appointment`, `Report`, `Announcement`, and `OtpCode`.
- Set up the global Prisma client in `utils/db.ts` utilizing `@prisma/adapter-libsql` for Next.js 15 compatibility.

### 2. Mocked Mobile OTP Authentication
- **Request OTP (`/api/auth/request-otp`)**:
  - Validates the phone number.
  - Generates a random 6-digit code.
  - Saves it to the database with a 5-minute expiration.
  - **MOCKED DELIVERY**: Prints the code beautifully to your terminal console instead of using a paid SMS API.
- **Verify OTP (`/api/auth/verify-otp`)**:
  - Checks if the OTP exists and hasn't expired.
  - Verifies the entered code against the database.
  - Automatically creates a default "Patient" account if one doesn't exist.
  - Creates a secure, HTTP-only JWT session cookie using `jose`.
  - Clears the OTP from the database.

### 3. Patient Portal Dashboard
- Updated `app/login/page.tsx` to handle the two-step interactive UI (Request -> Verify).
- Implemented client-side error handling (e.g., "Invalid OTP", "Expired").
- Added a protected dashboard route at `/dashboard` that reads the JWT session. If a user is not logged in, it redirects them back to `/login`.
- Created a `/api/auth/logout` endpoint that clears the session and returns the user to the login page.

## What Was Tested
- **Database Generation**: Successfully ran `npx prisma db push` to generate the SQLite file.
- **Dependencies**: Verified `@prisma/client`, `jose`, and `@libsql/client` are cleanly installed.

> [!TIP]
> **Try it yourself!**
> 1. Run the development server with `npm run dev`.
> 2. Navigate to `http://localhost:3000/login`.
> 3. Enter a 10-digit number and click "Send OTP".
> 4. Look at your VS Code terminal running the server—you will see a log like `🔑 MOCK OTP FOR 9876543210: 123456`.
> 5. Type that code into the UI and log in securely to the Dashboard!
