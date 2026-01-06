import { Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'
import { AnalyticsService } from '../services/analytics.service.js'

/**
 * Get statistics for the current user's organization
 */
export const getOrganizationStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const endOfToday = new Date();
        endOfToday.setHours(23, 59, 59, 999);

        const [
            locationCount,
            activeLocationCount,
            userCount,
            instructorCount,
            classCount,
            bookingCount,
            totalRevenue,
            activeMembershipCount,
            todayClassCount,
            pendingBookingCount,
            retentionCohorts,
        ] = await Promise.all([
            prisma.location.count({ where: { organizationId } }),
            prisma.location.count({ where: { organizationId, isActive: true } }),
            prisma.user.count({ where: { organizationId, role: 'CLIENT' } }),
            prisma.user.count({ where: { organizationId, role: 'INSTRUCTOR' } }),
            prisma.class.count({ where: { organizationId } }),
            prisma.booking.count({ where: { class: { organizationId } } }),
            prisma.payment.aggregate({
                where: {
                    user: { organizationId },
                    status: 'SUCCESS',
                },
                _sum: { amount: true },
            }),
            prisma.membership.count({
                where: {
                    status: 'ACTIVE',
                    user: { organizationId }
                }
            }),
            prisma.class.count({
                where: {
                    organizationId,
                    startTime: { gte: today, lte: endOfToday }
                }
            }),
            prisma.booking.count({
                where: {
                    class: { organizationId },
                    status: 'CONFIRMED'
                }
            }),
            AnalyticsService.getClientRetentionCohorts(organizationId)
        ])

        res.json({
            success: true,
            data: {
                totalLocations: locationCount,
                activeLocations: activeLocationCount,
                totalClients: userCount,
                totalInstructors: instructorCount,
                totalClasses: classCount,
                totalBookings: bookingCount,
                monthlyRevenue: Number(totalRevenue._sum.amount || 0),
                activeMemberships: activeMembershipCount,
                todayClasses: todayClassCount,
                pendingBookings: pendingBookingCount,
                revenueGrowth: 0,
                retentionCohorts,
            },
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Get locations for the current user's organization
 */
export const getOrganizationLocations = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const locations = await prisma.location.findMany({
            where: { organizationId },
            include: {
                _count: {
                    select: {
                        users: true,
                        classes: true,
                    },
                },
            },
            orderBy: { name: 'asc' },
        })

        // Enrich with revenue per location
        const locationsWithRevenue = await Promise.all(
            locations.map(async (loc) => {
                const revenueResult = await prisma.payment.aggregate({
                    where: {
                        user: { locationId: loc.id },
                        status: 'SUCCESS',
                    },
                    _sum: { amount: true },
                })

                return {
                    ...loc,
                    revenue: Number(revenueResult._sum.amount || 0),
                    clients: loc._count.users,
                    classesCount: loc._count.classes,
                }
            })
        )

        res.json({
            success: true,
            locations: locationsWithRevenue,
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Get organization profile
 */
export const getOrganizationProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const organization = await prisma.organization.findUnique({
            where: { id: organizationId },
        })

        if (!organization) {
            return res.status(404).json({
                success: false,
                error: { message: 'Organization not found', code: 'NOT_FOUND' },
            })
        }

        res.json({
            success: true,
            organization,
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Get dashboard stats for Owner/Admin
 */
export const getOwnerDashboardStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const endOfToday = new Date()
        endOfToday.setHours(23, 59, 59, 999)

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const [
            todaysClasses,
            pendingPayments,
            weeklyRevenue,
        ] = await Promise.all([
            prisma.class.findMany({
                where: {
                    organizationId,
                    startTime: { gte: today, lte: endOfToday },
                },
                include: { _count: { select: { bookings: true } } }
            }),
            prisma.payment.aggregate({
                where: {
                    user: { organizationId },
                    status: 'PENDING',
                },
                _sum: { amount: true },
                _count: true,
            }),
            prisma.payment.aggregate({
                where: {
                    user: { organizationId },
                    status: 'SUCCESS',
                    createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
                },
                _sum: { amount: true },
            }),
        ])

        const expectedRevenue = todaysClasses.reduce((sum, cls) => sum + Number(cls.price) * cls._count.bookings, 0)
        const activeInstructors = new Set(todaysClasses.map(c => c.instructorId)).size

        // Calculate Revenue Growth and Projected Mastery (for Paid Users)
        let revenueGrowth = 0
        let projectedMonthlyRevenue = 0

        const org = await prisma.organization.findUnique({
            where: { id: organizationId },
            select: { subscriptionStatus: true }
        })

        if (org?.subscriptionStatus === 'ACTIVE_PAID') {
            const lastMonthRevenue = await prisma.payment.aggregate({
                where: {
                    user: { organizationId },
                    status: 'SUCCESS',
                    createdAt: {
                        gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000),
                        lte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                    },
                },
                _sum: { amount: true },
            })

            const currentMonthRevenue = Number(weeklyRevenue._sum.amount || 0) * 4 // Rough projection
            const prevAmt = Number(lastMonthRevenue._sum.amount || 0)
            if (prevAmt > 0) {
                revenueGrowth = ((currentMonthRevenue - prevAmt) / prevAmt) * 100
            }
            projectedMonthlyRevenue = currentMonthRevenue * 1.2 // Assuming 20% growth from marketing nudges
        }

        res.json({
            success: true,
            stats: {
                todaysClassCount: todaysClasses.length,
                expectedRevenue,
                activeInstructors,
                pendingDues: Number(pendingPayments._sum.amount || 0),
                pendingDuesCount: pendingPayments._count,
                weeklyRevenue: Number(weeklyRevenue._sum.amount || 0),
                revenueGrowth: Math.round(revenueGrowth),
                projectedMonthlyRevenue: Math.round(projectedMonthlyRevenue),
                isPremium: org?.subscriptionStatus === 'ACTIVE_PAID'
            },
        })
    } catch (error) {
        next(error)
    }
}
