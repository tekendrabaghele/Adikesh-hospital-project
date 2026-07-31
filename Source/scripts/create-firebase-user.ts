import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import fs from "fs";
import dotenv from "dotenv";

if (fs.existsSync(".env")) dotenv.config({ path: ".env" });

if (!getApps().length) {
  initializeApp({
    credential: cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    }),
  });
}

const authAdmin = getAuth();

async function createFirebaseUser() {
  const email = "labtech@adikesh.com";
  const password = "LabTechPassword123!";
  const name = "Test Lab Technician";

  let firebaseUid = "";
  try {
    const firebaseUser = await authAdmin.createUser({
      email,
      password,
      displayName: name,
    });
    firebaseUid = firebaseUser.uid;
    console.log(firebaseUid);
  } catch (err: any) {
    if (err.code === "auth/email-already-exists") {
      const existing = await authAdmin.getUserByEmail(email);
      firebaseUid = existing.uid;
      await authAdmin.updateUser(firebaseUid, { password });
      console.log(firebaseUid);
    } else {
      console.error(err);
      process.exit(1);
    }
  }
}

createFirebaseUser();
