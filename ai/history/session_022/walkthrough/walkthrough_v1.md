# Walkthrough: Decentralized Secure Storage Migration (Storj DCS)

This document summarizes the changes implemented to migrate the hospital platform from Firebase Storage to Storj DCS, establishing a highly secure and decentralized method for handling sensitive patient lab reports.

## Changes Implemented

### 1. Environment & S3 Client Setup
- Installed `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner` to communicate with the Storj S3-compatible gateway.
- Injected the required `STORJ_ACCESS_KEY_ID`, `STORJ_SECRET_ACCESS_KEY`, and `STORJ_BUCKET_NAME` into your `.env` and `.env.local` files.
- Built a singleton S3 client at `Source/lib/storj.ts` to connect to `gateway.storjshare.io`.

### 2. Secure Upload Architecture (Presigned URLs)
- Created the Server Action `getUploadPresignedUrl` in `Source/app/lab/dashboard/actions.ts`.
- Rewrote the Laboratory `UploadReportForm.tsx`. Instead of using the Firebase SDK client to directly stream files, it now dynamically requests a short-lived S3 upload URL from our backend, and utilizes the native `fetch` API (`PUT`) to push the file bytes directly to the Storj edge nodes.
- Stripped all `firebase/storage` imports from the client bundle to eliminate overhead and finalize the Firebase removal for this component.

### 3. Secure Download Architecture
- Previously, the database stored a permanent, public download URL for every report. This was a critical security flaw.
- We modified the backend to store only the **Object Key** instead of a public URL.
- We created a new secure API route: `GET /api/reports/[id]/download`.
- When a Doctor or Patient clicks to view a report, the request hits this endpoint, verifying their session cookie and RBAC permissions (`isOwner` or `isHospitalStaff`). If authorized, it dynamically generates an S3 Presigned Download URL (valid for 1 hour) and HTTP Redirects the browser to it seamlessly.

### 4. Documentation & Verification
- Updated `Doc/ARCHITECTURE.md`, `Doc/REQUIREMENTS.md`, and `Doc/PROJECT_STATUS.md` to reflect the new Storage architecture.
- Resolved all TypeScript constraints related to Next.js 15 Route Handler `params` promises.
- `npm run check` (Linting, TypeScript, Security Tests) passes completely.

## Next Steps
The new upload functionality is live in the codebase. To begin using it:
1. Since the dev server is running, the environment variable changes require a restart. Run the restart server command if you haven't already.
2. Login as a Lab Tech, navigate to the dashboard, and try uploading a new report for a patient.
3. Login as the patient (or Doctor) and ensure the report can be securely viewed.
