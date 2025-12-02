import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

pool.on("connect", () => console.log("✅ PostgreSQL Connected"));
pool.on("error", (err) => console.error("❌ Database Error:", err.message));

export default pool;
