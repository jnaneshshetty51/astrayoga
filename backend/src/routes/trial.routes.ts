import { Router } from 'express';
import {
  processExpiredTrials,
  getTrialStats,
  manualUpgrade,
  sendExpirationNotifications,
} from '../controllers/trial.controller.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

// Apply authentication to all trial routes
router.use(authenticateToken);

// Process expired trials (for cron jobs)
router.post('/process-expired', processExpiredTrials);

// Get trial statistics
router.get('/stats', getTrialStats);

// Manually upgrade an organization
router.post('/upgrade/:organizationId', manualUpgrade);

// Send expiration notifications
router.post('/send-notifications', sendExpirationNotifications);

export default router;
