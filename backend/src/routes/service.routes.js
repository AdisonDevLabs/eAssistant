import { Router } from 'express';
import { serviceController } from '../controllers/service.controller.js';
import { validateTranslationRequest } from '../validators/service.validator.js';

const router = Router();

// GET /api/v1/services/
router.get('/', serviceController.handleGetAllServices);

// POST /api/v1/services/:id/translate
router.post(
  '/:id/translate',
  validateTranslationRequest, // 1. Validate the request
  serviceController.handleGetTranslation // 2. Run the controller
);


export default router;