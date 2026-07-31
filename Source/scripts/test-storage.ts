import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
    storageBucket: "adikesh-hospital-b9c62.appspot.com", // test with the .appspot one
  });
}

async function testStorage() {
  try {
    console.log("Testing storage upload...");
    const bucket = getStorage().bucket();
    const file = bucket.file("test.txt");
    await file.save("Hello world");
    console.log("Success with .firebasestorage.app");
  } catch (err) {
    console.error("Error with .firebasestorage.app:", err);
  }
}

testStorage();
