# Comprehensive Guide: Setting up Storj DCS (No Credit Card Required)

Storj Decentralized Cloud Storage provides 25GB of free storage per month without requiring any credit card or payment information. It is fully S3-compatible, making it a perfect drop-in replacement for file uploads.

Follow these exact steps to create an account, set up your bucket, and get your API keys.

---

### Step 1: Create a Free Storj Account
1. Go to [https://www.storj.io/](https://www.storj.io/) in your browser.
2. Click **"Start for Free"** or **"Sign Up"** in the top right corner.
3. Enter your email, create a password, and verify your email address.
4. When you log in, you will be taken to the Storj dashboard.

---

### Step 2: Create Your Storage Bucket
1. Look at the menu on the **left side** of the screen and click on **Buckets**.
2. Click the blue **"New Bucket"** button on the right side.
3. **Bucket Name:** Type `client-codex-reports` (or any name you prefer, all lowercase, no spaces).
4. Click **Create Bucket**.
5. You will see a prompt for End-to-End Encryption. You can click **"Continue without encryption password"** (or similar) because we are using Server-Side S3 compatible keys instead of their native client encryption.

---

### Step 3: Generate Your S3 Credentials
*This is the most important step. We need S3 credentials to connect our code to the bucket.*
1. Look at the menu on the **left side** of the screen and click on **Access**.
2. Scroll down to the **S3 Credentials** section (do not use the "Access Grants" section).
3. Click **"Create S3 Credentials"** (or "Generate S3 Credentials").
4. **Name:** Type "Client Codex Website".
5. **Permissions:** Select **All** (Read, Write, Delete, List).
6. **Buckets:** Select the `client-codex-reports` bucket you just created.
7. Click **Create**.
8. **STOP! Do not close this page!** You will now see your **Access Key**, **Secret Key**, and the **Endpoint**. Keep this tab open.

---

### Step 4: Add Everything to Your Codebase
1. Open your code editor.
2. Open the `.env` file and the `.env.local` file (if you have one).
3. Paste all of your new keys at the bottom of the files like this:

```env
STORJ_ENDPOINT="https://gateway.storjshare.io"
STORJ_ACCESS_KEY_ID="<paste your Access Key here>"
STORJ_SECRET_ACCESS_KEY="<paste your Secret Key here>"
STORJ_BUCKET_NAME="client-codex-reports"
```

*(Note: The `STORJ_ENDPOINT` is usually `https://gateway.storjshare.io`, but if the dashboard shows a different S3 endpoint URL like `https://gateway.eu1.storjshare.io`, use that one instead).*

You are completely done! Your free, secure cloud storage is ready to go!
