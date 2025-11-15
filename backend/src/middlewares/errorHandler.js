import { config } from '../config/env.js';

// Handles routes that don't exist
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // Passes the error to the global error handler
};

// Global error handler
// By using 4 arguments, Express recognizes this as an error handler
const globalErrorHandler = (err, req, res, next) => {
  // If the error has a status code (like 404, 401, 400), use it.
  // Otherwise, default to a 500 (Internal Server Error).
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  res.json({
    message: err.message,
    // We only show the stack trace in development mode for security
    stack: config.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
};

export { notFoundHandler, globalErrorHandler };