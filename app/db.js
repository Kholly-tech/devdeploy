import pg from "pg";

const { Pool } = pg;
export const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL })
  : new Pool();

const MAX_CONNECTION_ATTEMPTS = 10;
const RETRY_DELAY_MS = 2000;

export async function initializeDatabase() {
  let lastError;

  for (let attempt = 1; attempt <= MAX_CONNECTION_ATTEMPTS; attempt += 1) {
    try {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS notes (
          id SERIAL PRIMARY KEY,
          title TEXT NOT NULL,
          body TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      console.log("Database is ready");
      return;
    } catch (error) {
      lastError = error;
      if (attempt < MAX_CONNECTION_ATTEMPTS) {
        console.warn(
          `Database connection attempt ${attempt}/${MAX_CONNECTION_ATTEMPTS} failed; retrying in ${RETRY_DELAY_MS}ms`,
        );
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      }
    }
  }

  throw lastError;
}
