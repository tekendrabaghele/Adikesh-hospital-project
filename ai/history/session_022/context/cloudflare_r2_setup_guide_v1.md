# Comprehensive Guide: Setting up Cloudflare R2

Since you do not have a Cloudflare account yet, follow these exact steps to create one, set up your R2 storage bucket, configure it securely, and get your API keys.

> [!NOTE]
> Cloudflare R2 has a very generous free tier (10 GB/month storage, and NO egress fees). However, Cloudflare **requires a credit card or PayPal** on file to activate R2 to prevent abuse. You will not be charged unless you exceed the free tier.

---

### Step 1: Create a Cloudflare Account
1. Go to [https://dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) in your browser.
2. Enter your email and create a strong password.
3. Check your email inbox and click the verification link sent by Cloudflare.

---

### Step 2: Activate R2 Storage
1. Log into your new Cloudflare dashboard.
2. Look at the menu on the **left side** of the screen and click on **R2**.
3. Cloudflare will ask you to enter a payment method (Credit Card or PayPal) to unlock R2. Follow the on-screen instructions to add it.
4. Once your payment method is verified, you will be taken to the main R2 overview page.

---

### Step 3: Create Your Storage Bucket
1. On the main R2 page, click the blue **"Create bucket"** button on the right side.
2. **Name:** Type `client-codex-reports` (or any name you prefer, all lowercase, no spaces).
3. **Location hint:** Leave it as "Automatic".
4. Click the blue **"Create bucket"** button at the bottom.

---

### Step 4: Configure CORS (Crucial for File Uploads)
*Without this step, your browser will block the file uploads!*
1. You should now be inside your new bucket's dashboard. Click on the **Settings** tab at the top.
2. Scroll down until you see the **CORS Policy** section.
3. Click the **"Add CORS policy"** button.
4. Erase everything in the text box, and paste the following exact code:

```json
[
  {
    "AllowedOrigins": [
      "http://localhost:3000",
      "https://source-two-gamma.vercel.app"
    ],
    "AllowedMethods": [
      "GET",
      "PUT",
      "POST",
      "DELETE",
      "HEAD"
    ],
    "AllowedHeaders": [
      "*"
    ],
    "ExposeHeaders": []
  }
]
```
5. Click **Save**.

---

### Step 5: Find Your Account ID
1. Look up at the URL address bar in your web browser. 
2. The URL will look something like this:
   `https://dash.cloudflare.com/00112233445566778899aabbccddeeff/r2/default/buckets/...`
3. Copy that long 32-character string (`00112233445566778899aabbccddeeff`).
4. This is your **`R2_ACCOUNT_ID`**. Save it in a notepad for now.

---

### Step 6: Generate Your Secret API Tokens
1. Look at the menu on the **left side** of the screen, and click on **R2** again to go back to the main R2 page.
2. Look on the right side of the screen under your account details, and click **"Manage R2 API Tokens"**.
3. Click the blue **"Create API token"** button.
4. **Token name:** Type "Client Codex Website".
5. **Permissions:** Change this to **Admin Read & Write**.
6. **Specify bucket(s):** Select **"Apply to specific buckets only"** and choose your `client-codex-reports` bucket from the dropdown.
7. Scroll to the bottom and click the blue **"Create API Token"** button.
8. **STOP! Do not close this page!** You will now see your **Access Key ID** and **Secret Access Key**. Cloudflare will only show the Secret Access Key ONE TIME.

---

### Step 7: Add Everything to Your Codebase
1. Open your code editor.
2. Open the `.env` file and the `.env.local` file (if you have one).
3. Paste all of your new keys at the bottom of the files like this:

```env
R2_ACCOUNT_ID="<paste your 32-character Account ID from Step 5 here>"
R2_ACCESS_KEY_ID="<paste your Access Key ID from Step 6 here>"
R2_SECRET_ACCESS_KEY="<paste your Secret Access Key from Step 6 here>"
R2_BUCKET_NAME="client-codex-reports"
```

You are completely done! The environment is now perfectly configured.
