import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import * as dotenv from "dotenv";
import fs from "fs";

// Load environment variables manually since we are outside Next.js
if (fs.existsSync(".env")) dotenv.config({ path: ".env" });
if (fs.existsSync(".env.local")) dotenv.config({ path: ".env.local" });

import prisma from "../utils/db";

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

async function seedAdmin() {
  const email = "superadmin@adikesh.com"; // <-- CHANGE THIS
  const password = "AdminPassword123!"; // <-- CHANGE THIS
  const name = "System Administrator";
  const mobile_number = "0000000001";

  console.log(`Creating Admin Account for ${email}...`);

  try {
    // 1. Ensure Hospital exists
    let hospital = await prisma.hospital.findFirst();
    if (!hospital) {
      hospital = await prisma.hospital.create({
        data: { name: "Adikesh Hospital", location: "Central" },
      });
    }

    // 2. Try Create in Firebase
    let firebaseUid = "";
    try {
      const firebaseUser = await authAdmin.createUser({
        email,
        password,
        displayName: name,
      });
      firebaseUid = firebaseUser.uid;
      console.log(`Firebase User created: ${firebaseUid}`);
    } catch (err: any) {
      if (err.code === "auth/email-already-exists") {
        console.log("⚠️ Firebase user already exists. Fetching UID...");
        const existing = await authAdmin.getUserByEmail(email);
        firebaseUid = existing.uid;
      } else {
        throw err;
      }
    }

    // 3. Create or Update in Prisma
    const existingDbUser = await prisma.user.findFirst({ where: { email } });
    
    if (existingDbUser) {
      console.log("⚠️ This email already exists in Database. Updating their role...");
      await prisma.user.updateMany({
        where: { email },
        data: { role: "ADMIN", firebase_uid: firebaseUid },
      });
      console.log("✅ User promoted to ADMIN in Prisma.");
    } else {
      const dbUser = await prisma.user.create({
        data: {
          firebase_uid: firebaseUid,
          email,
          name,
          mobile_number,
          role: "ADMIN",
          status: "ACTIVE",
          hospital_id: hospital.id,
        },
      });
      console.log(`✅ Success! Admin user created in DB with ID: ${dbUser.id}`);
    }

    console.log(`You can now log in at http://localhost:3000/login with these credentials.`);
  } catch (error: any) {
    console.error("❌ Error creating admin:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedAdmin();
