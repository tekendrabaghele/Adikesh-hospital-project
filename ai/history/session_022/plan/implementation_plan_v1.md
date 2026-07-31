# Migrate File Uploads to Storj Decentralized Cloud Storage

This plan outlines the architecture for switching the medical report file uploads from Firebase Storage to **Storj**, which provides a generous free tier of 25GB with **no credit card required**. Storj provides an S3-compatible gateway (`gateway.storjshare.io`), so we will use the standard AWS SDK to generate presigned upload and download URLs. This allows the client browser to upload large files directly to Storj without routing the heavy payload through our Next.js API/Server Actions.

## User Review Required

> [!IMPORTANT]
> **Environment Configuration**
> Since you do not have the Storj bucket created yet, you will need to do this in your Storj dashboard:
> 1. Sign up for a free Storj account (no credit card needed).
> 2. Create a new bucket (e.g., `client-codex-reports`).
> 3. Go to **Access** -> **Create S3 Credentials**.
> 4. Add the following to your `.env` and `.env.local` files:
> ```env
> STORJ_ENDPOINT="https://gateway.storjshare.io"
> STORJ_ACCESS_KEY_ID="your_storj_access_key"
> STORJ_SECRET_ACCESS_KEY="your_storj_secret_key"
> STORJ_BUCKET_NAME="client-codex-reports"
> ```

> [!WARNING]
> **CORS Configuration**
> Note: Storj gateway usually handles CORS natively for presigned URLs by default. If we encounter issues during testing, we will use the AWS SDK to push a CORS policy to the bucket automatically.

## Proposed Changes

---

### 1. Remove Firebase Storage & Add Storj/S3 Dependencies

#### [MODIFY] package.json
- Remove `firebase` storage loads to clean up the codebase.
- Install S3 clients to interface with Storj: `npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner`

#### [MODIFY] Source/lib/firebase/config.ts
- Remove `getStorage` and the `storageBucket` configuration to strip out the Firebase Storage payload entirely.

---

### 2. Core S3 Storage Implementation

#### [NEW] Source/lib/storj.ts
- Create a singleton S3 client configured with Storj endpoints (`https://gateway.storjshare.io`) using the new environment variables.

---

### 3. Secure Server Actions (Upload & Download)

#### [MODIFY] Source/app/lab/dashboard/actions.ts
- Create `getUploadPresignedUrl(filename: string, contentType: string)`:
  - Generates a unique secure path (`reports/{hospital_id}/{timestamp}_{filename}`).
  - Uses `@aws-sdk/s3-request-presigner` to generate a secure `PUT` URL that expires in 5 minutes.
  - Returns the `presignedUrl` and the `objectKey` to the client.

#### [NEW] Source/app/actions/reports.ts
- Create `getDownloadPresignedUrl(reportId: string)`:
  - Authenticates the user (Patient or Staff).
  - Queries the DB to ensure the user has permission to view this report (e.g., it belongs to them).
  - Uses `@aws-sdk/s3-request-presigner` to generate a highly secure `GET` URL that expires in 1 hour.
  - Returns the temporary secure URL for viewing/downloading.

---

### 4. Frontend Updates

#### [MODIFY] Source/app/lab/dashboard/UploadReportForm.tsx
- Completely remove all Firebase `uploadBytes` logic.
- Fetch the secure `PUT` URL from the server action, execute a native `fetch(url, { method: 'PUT', body: file })` to push the file to Storj.
- Pass the secure `objectKey` (instead of a public URL) to the `uploadReport(actionData)` database action.

#### [MODIFY] Source/app/(patient)/dashboard/page.tsx (and other report viewers)
- Update the report download buttons to call `getDownloadPresignedUrl(report.id)` on click, wait for the secure URL, and then trigger the file download.

---

### 5. Documentation Updates
#### [MODIFY] Doc/ARCHITECTURE.md
- Document the shift from Firebase Storage to Storj and the Secure Presigned URL architecture.

#### [MODIFY] Doc/REQUIREMENTS.md
- Add the new Storj S3 environment requirements.
