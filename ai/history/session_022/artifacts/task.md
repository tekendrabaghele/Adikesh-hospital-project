# Storj Migration Execution Tasks

- `[x]` 1. Environment Configuration: Inject Storj credentials into `.env` and `.env.local`.
- `[x]` 2. Dependencies: Install `@aws-sdk/client-s3` and `@aws-sdk/s3-request-presigner`.
- `[x]` 3. Firebase Cleanup: Remove Firebase Storage initialization from `config.ts`.
- `[x]` 4. S3 Setup: Create `lib/storj.ts` S3 client.
- `[x]` 5. Upload Action: Build `getUploadPresignedUrl` in `actions.ts`.
- `[x]` 6. Download Action: Build `getDownloadPresignedUrl` for secure access.
- `[x]` 7. Frontend Update (Upload): Rewrite `UploadReportForm.tsx` to use native fetch with the presigned URL.
- `[x]` 8. Frontend Update (View): Update dashboard files to use the secure download URL.
- `[x]` 9. Documentation: Thoroughly update `ARCHITECTURE.md`, `REQUIREMENTS.md`, and `PROJECT_STATUS.md`.
