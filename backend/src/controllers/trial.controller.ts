import { Request, Response, NextFunction } from 'express';
import { TrialService } from '../services/trial.service.js';
import { AuthRequest } from '../middleware/auth.js';

export const processExpiredTrials = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await TrialService.processExpiredTrials();
    res.json({
      success: true,
      message: `Processed ${result.processed} expired trials`,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const getTrialStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await TrialService.getTrialStats();
    res.json({
      success: true,
      ...stats,
    });
  } catch (error) {
    next(error);
  }
};

export const manualUpgrade = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { organizationId } = req.params;

    // Check if user has permission (super admin or org admin of the organization)
    if (req.userRole !== 'SUPER_ADMIN') {
      // TODO: Add organization ownership check
      return res.status(403).json({
        success: false,
        error: { message: 'Insufficient permissions', code: 'FORBIDDEN' },
      });
    }

    const result = await TrialService.manualUpgrade(organizationId);
    res.json({
      success: true,
      message: 'Organization upgraded successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const sendExpirationNotifications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await TrialService.sendExpirationNotifications();
    res.json({
      success: true,
      message: `Sent notifications to ${result.notified} organizations`,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};
