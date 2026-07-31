import { createClient } from "@libsql/client";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const client = createClient({
  url: process.env.DATABASE_URL!,
  authToken: process.env.DATABASE_AUTH_TOKEN!,
});

async function run() {
  const result = await client.execute(`SELECT id, email, name, mobile_number, firebase_uid FROM User LIMIT 10`);
  console.log("Turso Users:");
  console.table(result.rows);
}

run().catch(console.error);
