# Phase 2: Database Setup & Authentication

We have already completed the foundation (Phase 1) in a previous session, successfully building out the Next.js scaffold, Emerald Green & Slate Tailwind theme, and the core public pages (`/about`, `/contact`, `/doctors`, `/departments`, `/login`).

This plan covers Phase 2: establishing the backend database connection and building the WhatsApp OTP Authentication flow for the Patient Portal.

## User Review Required
> [!IMPORTANT]
> - Do you approve of using **Prisma ORM** with a PostgreSQL database as our data layer?
> - Do you approve this plan to begin setting up the database schemas and auth logic?

## Open Questions
- Do you have a PostgreSQL connection string ready to put into our `.env.local` file, or should I use a local SQLite database file temporarily for development?
- For the WhatsApp OTP, do we have an active WhatsApp Business API provider (like Twilio or Meta), or should I mock the OTP delivery in the console for now?

## Proposed Changes

### Database Configuration (Prisma)
#### [NEW] `prisma/schema.prisma`
- Initialize Prisma.
- Define the multi-tenant database models as specified in `DATABASE.md`: `Hospital`, `User`, `Department`, `Service`, `Appointment`, `Report`, `Announcement`.
#### [MODIFY] `package.json`
- Install `prisma` and `@prisma/client`.
#### [NEW] `d:\projects\Clients\01_client\Source\utils\db.ts`
- Create the global Prisma client singleton to prevent connection exhaustion in development.

### Authentication API (Next.js Routes)
#### [NEW] `d:\projects\Clients\01_client\Source\app\api\auth\request-otp\route.ts`
- Create the POST endpoint to generate a 6-digit OTP, save it to the database/cache, and mock the WhatsApp delivery.
#### [NEW] `d:\projects\Clients\01_client\Source\app\api\auth\verify-otp\route.ts`
- Create the POST endpoint to verify the OTP and generate an HTTP-only JWT session cookie.
#### [NEW] `d:\projects\Clients\01_client\Source\utils\session.ts`
- Helper functions to sign and verify JWT tokens securely.

### Login UI Integration
#### [MODIFY] `d:\projects\Clients\01_client\Source\app\login\page.tsx`
- Connect the existing UI forms to our new `request-otp` and `verify-otp` API endpoints.
- Add client-side state handling for loading spinners and error toasts.

## Verification Plan
### Automated Tests
- Run `npx prisma generate` and `npx prisma db push` to verify the schema is valid and syncs with the database.
### Manual Verification
- Attempt to log in through the `/login` UI.
- Verify that a 6-digit OTP is logged to the terminal console.
- Enter the OTP and verify that an HTTP-only JWT cookie is successfully set in the browser.
