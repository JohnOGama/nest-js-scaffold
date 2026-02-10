import { Pool } from "pg";

export function poolConnection(databaseUrl: string): Pool {
  const pool = new Pool({
    connectionString: databaseUrl,
    ssl: true,
  });
  return pool;
}
