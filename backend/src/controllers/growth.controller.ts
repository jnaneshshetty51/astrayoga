import { Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

/**
 * Get all available marketing services (MaaS)
 */
export const getMarketingServices = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const services = await prisma.marketingService.findMany({
            where: { isActive: true }
        })

        res.json({
            success: true,
            data: services
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Purchase a marketing growth service
 */
export const purchaseMarketingService = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req
        const { serviceId } = req.body

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const service = await prisma.marketingService.findUnique({
            where: { id: serviceId }
        })

        if (!service) {
            return res.status(404).json({
                success: false,
                error: { message: 'Service not found', code: 'NOT_FOUND' }
            })
        }

        const order = await prisma.marketingOrder.create({
            data: {
                organizationId,
                serviceId,
                amount: service.price,
                status: 'PENDING'
            }
        })

        res.json({
            success: true,
            data: order
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Get AI-driven growth recommendations based on studio data
 */
export const getGrowthRecommendations = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        // Fetch data for analysis
        const [org, lowAttendanceClasses, stats] = await Promise.all([
            prisma.organization.findUnique({
                where: { id: organizationId },
                select: { subscriptionStatus: true, createdAt: true }
            }),
            prisma.class.findMany({
                where: {
                    organizationId,
                    startTime: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
                },
                include: { _count: { select: { bookings: true } } }
            }),
            prisma.$transaction([
                prisma.user.count({ where: { organizationId, role: 'CLIENT' } }),
                prisma.class.count({ where: { organizationId } }),
                prisma.booking.count({
                    where: {
                        class: { organizationId },
                        createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }
                    }
                })
            ])
        ])

        const [clientCount, totalClasses, recentBookings] = stats
        const recommendations = []

        // --- TRIAL-SPECIFIC NUDGES ---

        // Nudge 1: Empty Studio (No Clients)
        if (clientCount === 0) {
            recommendations.push({
                id: 'INVITE_CLIENTS',
                title: 'Invite Your First Client',
                description: 'Your studio looks a bit empty. Add your practitioners manually or share your booking link to start earning.',
                type: 'ONBOARDING',
                priority: 'HIGH',
                actionLink: '/clients/new',
                actionLabel: 'Add Client'
            })
        }

        // Nudge 2: No Classes Scheduled
        if (totalClasses === 0) {
            recommendations.push({
                id: 'SCHEDULE_CLASS',
                title: 'Schedule Your First Class',
                description: 'Ready to teach? Set up your first yoga session so clients can start booking.',
                type: 'ONBOARDING',
                priority: 'HIGH',
                actionLink: '/classes/new',
                actionLabel: 'Create Class'
            })
        }

        // Nudge 3: Low Engagement (Few Bookings in last 7 days)
        if (totalClasses > 0 && recentBookings < 5) {
            recommendations.push({
                id: 'PROMOTE_SCHEDULE',
                title: 'Promote Your Schedule',
                description: 'You have active classes but low bookings. Use our "Morning Rush" content pack to boost attendance.',
                type: 'MARKETING',
                priority: 'MEDIUM',
                actionLink: '/growth/services',
                actionLabel: 'Get Content Pack'
            })
        }

        // Trial conversion trigger (Keep this but update language)
        if (org?.subscriptionStatus === 'TRIAL_ACTIVE') {
            recommendations.push({
                id: 'TRIAL_UPGRADE',
                title: 'Secure Your Future Growth',
                description: 'Your 7-day masterclass trial is active. Upgrade to a paid plan now to ensure zero interruption in payouts.',
                type: 'UPSELL',
                priority: 'HIGH',
                actionLink: '/billing',
                actionLabel: 'Upgrade & Scale'
            })
        }

        // Attendance-based logic
        const underPerformingClasses = lowAttendanceClasses.filter(c => (c._count.bookings / c.capacity) < 0.5)
        if (underPerformingClasses.length > 0) {
            recommendations.push({
                id: 'AD_CAMPAIGN',
                title: 'Fill Empty Slots',
                description: `Your ${underPerformingClasses.length} upcoming classes are below 50% capacity. Launch an automated WhatsApp nudge?`,
                type: 'MARKETING',
                priority: 'MEDIUM',
                actionLink: '/automation',
                actionLabel: 'Launch Nudge'
            })
        }

        // Store growth logic (Static for now, but could be based on order history)
        recommendations.push({
            id: 'MERCH_DEMAND',
            title: 'Affiliate Merch Ready',
            description: 'Yoga mats and blocks are trending this week. Add them to your store to earn 15% passive commission.',
            type: 'STORE',
            priority: 'LOW',
            actionLink: '/store',
            actionLabel: 'Update Store'
        })

        res.json({
            success: true,
            data: recommendations
        })
    } catch (error) {
        next(error)
    }
}
