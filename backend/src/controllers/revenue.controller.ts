import { Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

/**
 * Get unified revenue statistics for the organization
 */
export const getRevenueStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const [org, affiliateStats, subscriptionRevenue] = await Promise.all([
            prisma.organization.findUnique({
                where: { id: organizationId },
                select: { commissionBalance: true, subscriptionStatus: true }
            }),
            prisma.affiliateOrder.aggregate({
                where: { organizationId, status: 'COMPLETED' },
                _sum: { commissionEarned: true },
                _count: true
            }),
            prisma.payment.aggregate({
                where: {
                    user: { organizationId },
                    status: 'SUCCESS'
                },
                _sum: { amount: true }
            })
        ])

        res.json({
            success: true,
            data: {
                totalRevenue: Number(subscriptionRevenue._sum.amount || 0) + Number(affiliateStats._sum.commissionEarned || 0),
                subscriptionRevenue: Number(subscriptionRevenue._sum.amount || 0),
                storeCommissions: Number(affiliateStats._sum.commissionEarned || 0),
                availableBalance: Number(org?.commissionBalance || 0),
                withdrawalCount: affiliateStats._count,
                subscriptionStatus: org?.subscriptionStatus
            }
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Get unified transaction history (Subscriptions + Store Commissions)
 */
export const getRevenueHistory = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req
        const { limit = 10, offset = 0 } = req.query

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        // Fetch both types of revenue events
        const [subscriptions, storeSales] = await Promise.all([
            prisma.payment.findMany({
                where: { user: { organizationId }, status: 'SUCCESS' },
                include: { user: { select: { name: true } } },
                orderBy: { createdAt: 'desc' },
                take: Number(limit)
            }),
            prisma.affiliateOrder.findMany({
                where: { organizationId, status: 'COMPLETED' },
                include: { product: { select: { name: true } } },
                orderBy: { createdAt: 'desc' },
                take: Number(limit)
            })
        ])

        // Merge and sort
        const history = [
            ...subscriptions.map(s => ({
                id: s.id,
                source: `Subscription: ${s.user.name}`,
                type: 'SUBSCRIPTION',
                amount: Number(s.amount),
                date: s.createdAt,
                status: s.status
            })),
            ...storeSales.map(o => ({
                id: o.id,
                source: `Store Sale: ${o.product.name}`,
                type: 'AFFILIATE',
                amount: Number(o.commissionEarned),
                date: o.createdAt,
                status: o.status
            }))
        ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(Number(offset), Number(offset) + Number(limit))

        res.json({
            success: true,
            data: history
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Request a withdrawal of commissions
 */
export const requestWithdrawal = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId } = req
        const { amount, bankDetails } = req.body

        if (!organizationId) {
            return res.status(403).json({
                success: false,
                error: { message: 'Organization context missing', code: 'FORBIDDEN' },
            })
        }

        const org = await prisma.organization.findUnique({
            where: { id: organizationId },
            select: { commissionBalance: true }
        })

        if (!org || Number(org.commissionBalance) < Number(amount)) {
            return res.status(400).json({
                success: false,
                error: { message: 'Insufficient commission balance', code: 'INSUFFICIENT_FUNDS' }
            })
        }

        // Create withdrawal and update balance in a transaction
        const withdrawal = await prisma.$transaction([
            prisma.withdrawal.create({
                data: {
                    organizationId,
                    amount: Number(amount),
                    bankDetails,
                    status: 'PENDING'
                }
            }),
            prisma.organization.update({
                where: { id: organizationId },
                data: {
                    commissionBalance: { decrement: Number(amount) }
                }
            })
        ])

        res.json({
            success: true,
            data: withdrawal[0]
        })
    } catch (error) {
        next(error)
    }
}
