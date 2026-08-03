import express from 'express';
import { getHealthStatus } from '../controllers/healthController.js';

const router = express.Router();

/**
 * @route GET /api/v1/health
 * @desc Get backend system health status
 * @access Public
 */
router.get('/', getHealthStatus);

export default router;
