import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const client = createClient({
  url: process.env.DATABASE_URL!,
  authToken: process.env.DATABASE_AUTH_TOKEN!,
});

async function migrate() {
  console.log("Connecting to:", process.env.DATABASE_URL);
  
  // 1. Add gender and age to User table
  // SQLite doesn't support DROP NOT NULL, so we create a new table
  
  await client.execute(`PRAGMA foreign_keys=off;`);
  
  await client.execute(`
    CREATE TABLE IF NOT EXISTS "User_new" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "hospital_id" TEXT NOT NULL,
        "name" TEXT,
        "mobile_number" TEXT,
        "gender" TEXT,
        "age" INTEGER,
        "email" TEXT,
        "firebase_uid" TEXT,
        "role" TEXT NOT NULL,
        "status" TEXT NOT NULL DEFAULT 'ACTIVE',
        "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "User_hospital_id_fkey" FOREIGN KEY ("hospital_id") REFERENCES "Hospital" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
    );
  `);
  
  await client.execute(`
    INSERT INTO "User_new" ("id", "hospital_id", "name", "mobile_number", "email", "firebase_uid", "role", "status", "created_at")
    SELECT "id", "hospital_id", "name", "mobile_number", "email", "firebase_uid", "role", "status", "created_at" FROM "User";
  `);
  
  await client.execute(`DROP TABLE "User";`);
  await client.execute(`ALTER TABLE "User_new" RENAME TO "User";`);
  
  await client.execute(`CREATE UNIQUE INDEX "User_email_key" ON "User"("email");`);
  await client.execute(`CREATE UNIQUE INDEX "User_firebase_uid_key" ON "User"("firebase_uid");`);
  await client.execute(`CREATE UNIQUE INDEX "User_hospital_id_mobile_number_key" ON "User"("hospital_id", "mobile_number");`);
  
  await client.execute(`PRAGMA foreign_keys=on;`);
  
  console.log("✅ User table migrated successfully!");
}

migrate().catch(console.error);
