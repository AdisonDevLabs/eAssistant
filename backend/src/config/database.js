import { Pool } from 'pg';
import { config } from './env.js';

// This is our single source of truth for the database connection
const pool = new Pool({
  connectionString: config.DATABASE_URL,
  // This is CRITICAL for cloud providers (Supabase, Neon, Render)
  // that require SSL.
  ssl: config.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

// We'll export a 'query' function that automatically uses the pool
// This is a good practice for abstraction
export const db = {
  query: (text, params) => pool.query(text, params),
};

// We also export the pool itself in case we need to
// manually manage transactions
export default pool;