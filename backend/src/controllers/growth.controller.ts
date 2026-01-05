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
        const [org, lowAttendanceClasses] = await Promise.all([
            prisma.organization.findUnique({
                where: { id: organizationId },
                select: { subscriptionStatus: true }
            }),
            prisma.class.findMany({
                where: {
                    organizationId,
                    startTime: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
                },
                include: { _count: { select: { bookings: true } } }
            })
        ])

        const recommendations = []

        // Trial conversion trigger
        if (org?.subscriptionStatus === 'TRIAL_ACTIVE') {
            recommendations.push({
                id: 'TRIAL_UPGRADE',
                title: 'Standardize & Scale',
                description: 'Upgrade to the Growth Plan now to keep your store commissions and advanced marketing ROI data.',
                type: 'UPSELL',
                priority: 'HIGH',
                actionLink: '/billing',
                actionLabel: 'Upgrade & Keep Earnings'
            })
        }

        // Attendance-based logic
        const underPerformingClasses = lowAttendanceClasses.filter(c => (c._count.bookings / c.capacity) < 0.5)
        if (underPerformingClasses.length > 3) {
            recommendations.push({
                id: 'AD_CAMPAIGN',
                title: 'Low Attendance Alert',
                description: `Your ${underPerformingClasses.length} morning classes are 50% below capacity. Run an Instagram ad campaign to fill them.`,
                type: 'MARKETING',
                priority: 'MEDIUM',
                actionLink: '/growth',
                actionLabel: 'Launch Campaign'
            })
        }

        // Store growth logic (Static for now, but could be based on order history)
        recommendations.push({
            id: 'MERCH_DEMAND',
            title: 'New Merchandise Ready',
            description: 'High demand for yoga mats detected in your area. Add them to your store and earn 15%.',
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
