import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import * as dotenv from "dotenv";
import fs from "fs";

// Load environment variables manually since we are outside Next.js
if (fs.existsSync(".env")) dotenv.config({ path: ".env" });
// Load environment variables manually since we are outside Next.js
if (fs.existsSync(".env")) dotenv.config({ path: ".env" });
if (fs.existsSync(".env.local")) dotenv.config({ path: ".env.local" });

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

async function seedLabTech() {
  const { default: prisma } = await import("../utils/db");
  const email = "labtech@adikesh.com";
  const password = "LabTechPassword123!";
  const name = "Test Lab Technician";
  const mobile_number = "0000000002";

  console.log(`Creating Lab Tech Account for ${email}...`);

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
        console.log("⚠️ Firebase user already exists. Updating password to ensure login works...");
        const existing = await authAdmin.getUserByEmail(email);
        firebaseUid = existing.uid;
        await authAdmin.updateUser(firebaseUid, { password });
      } else {
        throw err;
      }
    }

    // 3. Create or Update in Prisma
    const existingDbUser = await prisma.user.findFirst({ where: { email } });
    
    if (existingDbUser) {
      console.log("⚠️ This email already exists in Database. Updating their role to LAB_TECH...");
      await prisma.user.updateMany({
        where: { email },
        data: { role: "LAB_TECH", firebase_uid: firebaseUid },
      });
      console.log("✅ User updated to LAB_TECH in Prisma.");
    } else {
      const dbUser = await prisma.user.create({
        data: {
          firebase_uid: firebaseUid,
          email,
          name,
          mobile_number,
          role: "LAB_TECH",
          status: "ACTIVE",
          hospital_id: hospital.id,
        },
      });
      console.log(`✅ Success! Lab Tech user created in DB with ID: ${dbUser.id}`);
    }

    console.log(`You can now log in at http://localhost:3000/login with these credentials:`);
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
  } catch (error: any) {
    console.error("❌ Error creating Lab Tech:", error);
  } finally {
    await prisma.$disconnect();
  }
}

seedLabTech();
