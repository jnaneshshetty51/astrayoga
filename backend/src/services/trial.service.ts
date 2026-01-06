import prisma from '../config/database.js';
import { env } from '../config/env.js';

export class TrialService {
  /**
   * Check for expired trials and process automatic upgrades
   */
  static async processExpiredTrials() {
    try {
      const now = new Date();

      // Find organizations with expired trials
      const expiredTrials = await prisma.organization.findMany({
        where: {
          subscriptionStatus: 'TRIAL_ACTIVE',
          trialEndAt: {
            lte: now,
          },
        },
      });

      console.log(`Found ${expiredTrials.length} expired trials to process`);

      for (const org of expiredTrials) {
        try {
          await this.processTrialExpiration(org.id);
        } catch (error) {
          console.error(`Failed to process trial expiration for org ${org.id}:`, error);
        }
      }

      return { processed: expiredTrials.length };
    } catch (error) {
      console.error('Error processing expired trials:', error);
      throw error;
    }
  }

  /**
   * Process a single organization's trial expiration
   */
  static async processTrialExpiration(organizationId: string) {
    // Start a transaction to ensure data consistency
    return await prisma.$transaction(async (tx) => {
      // Get organization with current status
      const org = await tx.organization.findUnique({
        where: { id: organizationId },
        include: {
          users: {
            where: { role: 'ORG_ADMIN' },
            take: 1,
          },
        },
      });

      if (!org) {
        throw new Error(`Organization ${organizationId} not found`);
      }

      if (org.subscriptionStatus !== 'TRIAL_ACTIVE') {
        console.log(`Organization ${organizationId} is not in trial status`);
        return;
      }

      // TODO: Implement Razorpay mandate auto-debit
      // For now, we'll simulate the payment process

      const paymentSuccessful = await this.simulateMandatePayment(org);

      if (paymentSuccessful) {
        // Update organization to paid status
        await tx.organization.update({
          where: { id: organizationId },
          data: {
            subscriptionStatus: 'ACTIVE_PAID',
            trialEndAt: null, // Clear trial end date
          },
        });

        // TODO: Send success notification to user
        console.log(`Successfully upgraded organization ${organizationId} to paid plan`);

        // Log the successful upgrade
        await tx.auditLog.create({
          data: {
            action: 'TRIAL_UPGRADED',
            resource: 'Organization',
            resourceId: organizationId,
            details: 'Trial automatically upgraded to paid plan',
            organizationId,
            status: 'SUCCESS',
          },
        });

      } else {
        // Payment failed - set to past due
        await tx.organization.update({
          where: { id: organizationId },
          data: {
            subscriptionStatus: 'PAST_DUE',
          },
        });

        // TODO: Send payment failure notification
        console.log(`Payment failed for organization ${organizationId}, set to PAST_DUE`);

        // Log the failed upgrade
        await tx.auditLog.create({
          data: {
            action: 'TRIAL_UPGRADE_FAILED',
            resource: 'Organization',
            resourceId: organizationId,
            details: 'Trial upgrade failed - payment unsuccessful',
            organizationId,
            status: 'ERROR',
          },
        });
      }
    });
  }

  /**
   * Simulate mandate payment (replace with actual Razorpay integration)
   */
  private static async simulateMandatePayment(org: any): Promise<boolean> {
    // TODO: Implement actual Razorpay mandate debit
    // This should:
    // 1. Check if organization has a mandate token
    // 2. Call Razorpay API to debit the amount
    // 3. Handle success/failure responses

    // For development, randomly succeed (90% success rate)
    const successRate = env.NODE_ENV === 'production' ? 0.95 : 0.9;
    return Math.random() < successRate;
  }

  /**
   * Get trial statistics
   */
  static async getTrialStats() {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      activeTrials,
      expiringTomorrow,
      expiredUnprocessed,
      totalOrganizations,
    ] = await Promise.all([
      prisma.organization.count({
        where: { subscriptionStatus: 'TRIAL_ACTIVE' },
      }),
      prisma.organization.count({
        where: {
          subscriptionStatus: 'TRIAL_ACTIVE',
          trialEndAt: {
            gte: now,
            lt: tomorrow,
          },
        },
      }),
      prisma.organization.count({
        where: {
          subscriptionStatus: 'TRIAL_ACTIVE',
          trialEndAt: {
            lt: now,
          },
        },
      }),
      prisma.organization.count(),
    ]);

    return {
      activeTrials,
      expiringTomorrow,
      expiredUnprocessed,
      totalOrganizations,
      conversionRate: totalOrganizations > 0 ?
        ((totalOrganizations - activeTrials) / totalOrganizations * 100).toFixed(1) : '0',
    };
  }

  /**
   * Manually upgrade an organization (for testing or manual intervention)
   */
  static async manualUpgrade(organizationId: string) {
    return await this.processTrialExpiration(organizationId);
  }

  /**
   * Send trial expiration notifications
   */
  static async sendExpirationNotifications() {
    const now = new Date();
    const threeDaysFromNow = new Date(now);
    threeDaysFromNow.setDate(threeDaysFromNow.getDate() + 3);

    // Find trials expiring in 3 days
    const expiringTrials = await prisma.organization.findMany({
      where: {
        subscriptionStatus: 'TRIAL_ACTIVE',
        trialEndAt: {
          gte: now,
          lte: threeDaysFromNow,
        },
      },
      include: {
        users: {
          where: { role: 'ORG_ADMIN' },
          take: 1,
        },
      },
    });

    // TODO: Send notifications to users
    console.log(`Found ${expiringTrials.length} trials expiring soon`);

    for (const org of expiringTrials) {
      const daysLeft = Math.ceil((org.trialEndAt!.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

      // TODO: Send push notification and email
      console.log(`Trial expiring for org ${org.id} (${org.name}) in ${daysLeft} days`);
    }

    return { notified: expiringTrials.length };
  }
}
