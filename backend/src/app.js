import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config/env.js';
// We'll create these files in the next step
import mainRouter from './routes/index.js';
import { globalErrorHandler, notFoundHandler } from './middlewares/errorHandler.js';

const app = express();

// --- Core Middleware ---
// 1. Helmet for essential security headers
app.use(helmet());

// 2. CORS (Cross-Origin Resource Sharing)
// We only allow requests from our configured frontend origin
const corsOptions = {
  origin: config.CORS_ORIGIN,
};
app.use(cors(corsOptions));

// 3. Body Parser
// This is built-in to Express. It parses incoming JSON.
app.use(express.json());

// 4. Rate Limiting
// Protects our API from brute-force/spam attacks
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: 'Too many requests from this IP, please try again after 15 minutes',
});
app.use('/api', apiLimiter);

// --- Routes ---
// This is where all our 'v1' API routes will live
// We will build this 'mainRouter' next.
app.use('/api/v1', mainRouter);

// --- Error Handling Middleware ---
// 404 Not Found Handler (must be *after* routes)
app.use(notFoundHandler);

// Global Error Handler (must be *last*)
app.use(globalErrorHandler);

export default app;