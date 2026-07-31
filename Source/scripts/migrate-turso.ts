import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const client = createClient({
  url: process.env.DATABASE_URL!,
  authToken: process.env.DATABASE_AUTH_TOKEN!,
});

async function run() {
  console.log("Connecting to:", process.env.DATABASE_URL);
  await client.execute(`
    CREATE TABLE IF NOT EXISTS "LabTestProfile" (
        "id" TEXT NOT NULL PRIMARY KEY,
        "hospital_id" TEXT NOT NULL,
        "name" TEXT NOT NULL,
        "code" TEXT,
        "category" TEXT NOT NULL,
        "essential_features" TEXT,
        "price" REAL,
        "turnaround_time" TEXT,
        "is_active" BOOLEAN NOT NULL DEFAULT true,
        "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "LabTestProfile_hospital_id_fkey" FOREIGN KEY ("hospital_id") REFERENCES "Hospital" ("id") ON DELETE CASCADE ON UPDATE CASCADE
    );
  `);
  console.log("✅ LabTestProfile table created successfully on Turso production database!");
}

run().catch(console.error);
