import { Pool } from "pg";

declare global { var __badgesmithPool: Pool | undefined; }
const pool = globalThis.__badgesmithPool ?? new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: true }, max: 5 });
if (process.env.NODE_ENV !== "production") globalThis.__badgesmithPool = pool;
export { pool };
