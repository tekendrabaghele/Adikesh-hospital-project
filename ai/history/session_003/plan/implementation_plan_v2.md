# Phase 2: Database Setup & Authentication (Revised)

Based on your feedback, we will prioritize ease of setup, zero immediate costs, and future scalability. We will set up the backend infrastructure and the patient authentication system.

## Proposed Architecture Decisions

1. **Database:** We will use **Prisma ORM** with **SQLite** for now. 
2. **Authentication:** We will build the Mobile OTP flow, but **mock the delivery**.

## Proposed Changes

### 1. Database Configuration (Prisma & SQLite)
#### [NEW] `prisma/schema.prisma`
- Initialize Prisma configured for SQLite.
- Define the core database models as specified in `DATABASE.md`: `Hospital`, `User`, `Department`, `Service`, `Appointment`, `Report`, `Announcement`.
#### [MODIFY] `package.json`
- Install `prisma` (dev dependency) and `@prisma/client`.
#### [NEW] `d:\projects\Clients\01_client\Source\utils\db.ts`
- Create the Prisma client singleton to interact with our local database.

### 2. Authentication API (Next.js Routes)
#### [NEW] `d:\projects\Clients\01_client\Source\app\api\auth\request-otp\route.ts`
- Create the POST endpoint to generate a 6-digit OTP.
- **Save it to the database temporarily and print it to the terminal console (Mocked Delivery).**
#### [NEW] `d:\projects\Clients\01_client\Source\app\api\auth\verify-otp\route.ts`
- Create the POST endpoint to verify the OTP entered by the user.
- Generate an HTTP-only JWT (JSON Web Token) to securely keep the user logged in.
#### [NEW] `d:\projects\Clients\01_client\Source\utils\session.ts`
- Helper functions to create, encrypt, and read the JWT session tokens.

### 3. Login UI Integration
#### [MODIFY] `d:\projects\Clients\01_client\Source\app\login\page.tsx`
- Connect the existing UI forms to our new `request-otp` and `verify-otp` API endpoints.
- Add client-side state handling for loading spinners and error messages.
