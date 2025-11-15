import { z } from 'zod';

// Middleware to validate the request body for translation
export const validateTranslationRequest = (req, res, next) => {
  const schema = z.object({
    language: z.enum(['en', 'sw'], {
      required_error: 'Language is required',
      invalid_type_error: "Language must be 'en' (English) or 'sw' (Swahili)",
    }),
  });

  try {
    // Parse and validate the body
    req.body = schema.parse(req.body);
    next(); // Validation successful
  } catch (error) {
    // 'error.errors' contains an array of validation issues
    res.status(400).json({
      message: 'Invalid request data',
      errors: error.errors.map((err) => err.message),
    });
  }
};