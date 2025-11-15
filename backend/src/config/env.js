// We are using ES Modules, so 'import' is standard
// We add 'type': 'module' to backend/package.json
import 'dotenv/config'; // This loads the .env file
import { z } from 'zod';

// We use Zod to validate our environment variables at startup
// This fails *fast* if a critical variable is missing
const envSchema = z.object({
  PORT: z.coerce.number().default(5001),
  DATABASE_URL: z.string().url(),
  GEMINI_API_KEY: z.string().min(1),
  CORS_ORIGIN: z.string().url().default('http://localhost:5173'),
  NODE_ENV: z.string().default('development'),
});

// We parse and export this.
// If validation fails, the app will throw an error and exit.
export const config = envSchema.parse(process.env);