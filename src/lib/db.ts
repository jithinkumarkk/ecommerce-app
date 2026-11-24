import { Pool } from 'pg';
// 1. store a connection pool on the global object
const globalForPg = globalThis as unknown as {
  pool: Pool | undefined;
};

// 2. Reuse the existing connection if it exists; otherwise create a new one
export const dbConnection =
  globalForPg.pool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
  });

// 3. Save the connection in development so Next.js doesn't open a new one every time you save a file
if (process.env.NODE_ENV !== 'production') {
  globalForPg.pool = dbConnection;
}