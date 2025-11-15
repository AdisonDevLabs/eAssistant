import { Router } from 'express';
import serviceRouter from './service.routes.js';

const router = Router();

// This is our health check route, now inside the v1 router
router.get('/healthcheck', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'API v1 is healthy' });
});

// Any request to /api/v1/services will be handled by serviceRouter
router.use('/services', serviceRouter);

export default router;