import { S3Client } from '@aws-sdk/client-s3';

const globalForStorj = globalThis as unknown as {
  storjClient: S3Client | undefined;
};

// Use a singleton pattern to avoid recreating the S3 client in dev
export const storjClient =
  globalForStorj.storjClient ??
  new S3Client({
    endpoint: process.env.STORJ_ENDPOINT,
    credentials: {
      accessKeyId: process.env.STORJ_ACCESS_KEY_ID || '',
      secretAccessKey: process.env.STORJ_SECRET_ACCESS_KEY || '',
    },
    region: 'global', // 'global' or 'us-east-1' is standard for Storj
    forcePathStyle: true, // Necessary for Storj/S3-compatible endpoints
  });

if (process.env.NODE_ENV !== 'production') globalForStorj.storjClient = storjClient;
