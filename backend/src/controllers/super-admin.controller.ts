import { Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'
import { AuditService } from '../services/audit.service.js'
import { AnalyticsService } from '../services/analytics.service.js'

// Organizations Management
export const getOrganizations = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { search, status, page = 1, pageSize = 10 } = req.query
        const skip = (Number(page) - 1) * Number(pageSize)
        const take = Number(pageSize)

        const where: any = {}
        if (status === 'active') {
            where.isActive = true
        } else if (status === 'inactive') {
            where.isActive = false
        }

        if (search) {
            where.OR = [
                { name: { contains: search as string, mode: 'insensitive' } },
                { email: { contains: search as string, mode: 'insensitive' } },
            ]
        }

        const [organizations, total] = await Promise.all([
            prisma.organization.findMany({
                where,
                include: {
                    _count: {
                        select: {
                            users: true,
                            locations: true,
                            classes: true,
                        },
                    },
                    locations: {
                        select: {
                            id: true,
                            name: true,
                            city: true,
                        },
                        take: 5,
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take,
            }),
            prisma.organization.count({ where }),
        ])

        // Calculate revenue per organization
        const organizationsWithRevenue = await Promise.all(
            organizations.map(async (org) => {
                // Get total revenue from payments for users in this organization
                const revenueResult = await prisma.payment.aggregate({
                    where: {
                        user: {
                            organizationId: org.id,
                        },
                        status: 'SUCCESS',
                    },
                    _sum: {
                        amount: true,
                    },
                })

                const revenue = revenueResult._sum.amount || 0

                return {
                    ...org,
                    revenue: Number(revenue),
                }
            })
        )

        res.json({
            success: true,
            data: {
                items: organizationsWithRevenue,
                pagination: {
                    page: Number(page),
                    pageSize: Number(pageSize),
                    total,
                    totalPages: Math.ceil(total / Number(pageSize)),
                },
            },
        })

        // Log the audit action
        if (req.userId) {
            await AuditService.logUserAction(req.userId, 'viewed', 'Organizations', {
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: { filters: { search, status, page, pageSize } },
            })
        }
    } catch (error) {
        next(error)
    }
}

export const getOrganizationById = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params

        const organization = await prisma.organization.findUnique({
            where: { id },
            include: {
                users: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true,
                        role: true,
                    },
                },
                locations: {
                    include: {
                        _count: {
                            select: {
                                users: true,
                                classes: true,
                            },
                        },
                    },
                },
                _count: {
                    select: {
                        users: true,
                        locations: true,
                        classes: true,
                    },
                },
            },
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

export const updateOrganization = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const { name, email, phone, address, isActive } = req.body

        const oldOrg = await prisma.organization.findUnique({ where: { id } })
        if (!oldOrg) {
            return res.status(404).json({
                success: false,
                error: { message: 'Organization not found', code: 'NOT_FOUND' },
            })
        }

        const organization = await prisma.organization.update({
            where: { id },
            data: {
                ...(name && { name }),
                ...(email !== undefined && { email }),
                ...(phone !== undefined && { phone }),
                ...(address !== undefined && { address }),
                ...(isActive !== undefined && { isActive }),
            },
            include: {
                _count: {
                    select: {
                        users: true,
                        locations: true,
                        classes: true,
                    },
                },
            },
        })

        // Log the audit action
        if (req.userId) {
            await AuditService.logOrganizationAction(id, 'updated', 'Organization', {
                userId: req.userId,
                resourceId: id,
                details: `Updated organization: ${organization.name}`,
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: {
                    changes: {
                        name: name !== oldOrg.name ? { old: oldOrg.name, new: name } : undefined,
                        isActive: isActive !== undefined && isActive !== oldOrg.isActive ? { old: oldOrg.isActive, new: isActive } : undefined,
                    },
                },
            })
        }

        res.json({
            success: true,
            organization,
        })
    } catch (error) {
        if ((error as any).code === 'P2025') {
            return res.status(404).json({
                success: false,
                error: { message: 'Organization not found', code: 'NOT_FOUND' },
            })
        }
        next(error)
    }
}

export const deleteOrganization = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params

        // Check if organization exists
        const organization = await prisma.organization.findUnique({
            where: { id },
        })

        if (!organization) {
            return res.status(404).json({
                success: false,
                error: { message: 'Organization not found', code: 'NOT_FOUND' },
            })
        }

        // Log the audit action before deletion
        if (req.userId) {
            await AuditService.logOrganizationAction(id, 'deleted', 'Organization', {
                userId: req.userId,
                resourceId: id,
                details: `Deleted organization: ${organization.name}`,
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                status: 'WARNING',
            })
        }

        // Delete organization (cascade will delete related records)
        await prisma.organization.delete({
            where: { id },
        })

        res.json({
            success: true,
            message: 'Organization deleted successfully',
        })
    } catch (error) {
        next(error)
    }
}

// Platform Statistics
export const getPlatformStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { timeRange = '30d' } = req.query

        // Calculate date range
        const now = new Date()
        const startDate = new Date(now)
        if (timeRange === '7d') {
            startDate.setDate(now.getDate() - 7)
        } else if (timeRange === '30d') {
            startDate.setDate(now.getDate() - 30)
        } else if (timeRange === '90d') {
            startDate.setDate(now.getDate() - 90)
        } else if (timeRange === '1y') {
            startDate.setFullYear(now.getFullYear() - 1)
        }

        const [
            orgCount,
            activeOrgCount,
            userCount,
            classCount,
            bookingCount,
            totalRevenue,
            revenueThisPeriod,
            newSignupsThisMonth,
            retentionCohorts,
        ] = await Promise.all([
            prisma.organization.count(),
            prisma.organization.count({ where: { isActive: true } }),
            prisma.user.count({ where: { role: 'CLIENT' } }),
            prisma.class.count(),
            prisma.booking.count(),
            prisma.payment.aggregate({
                _sum: { amount: true },
                where: { status: 'SUCCESS' },
            }),
            prisma.payment.aggregate({
                _sum: { amount: true },
                where: {
                    status: 'SUCCESS',
                    createdAt: { gte: startDate },
                },
            }),
            prisma.organization.count({
                where: {
                    createdAt: {
                        gte: new Date(now.getFullYear(), now.getMonth(), 1),
                    },
                },
            }),
            AnalyticsService.getOrganizationRetentionCohorts(),
        ])

        // Calculate averages
        const avgRevenuePerOrg = activeOrgCount > 0
            ? Number(totalRevenue._sum.amount || 0) / activeOrgCount
            : 0
        const avgClientsPerOrg = activeOrgCount > 0
            ? userCount / activeOrgCount
            : 0

        res.json({
            success: true,
            stats: {
                totalOrganizations: orgCount,
                activeOrganizations: activeOrgCount,
                totalClients: userCount,
                totalClasses: classCount,
                totalBookings: bookingCount,
                totalRevenue: Number(totalRevenue._sum.amount || 0),
                revenueThisPeriod: Number(revenueThisPeriod._sum.amount || 0),
                avgRevenuePerOrg,
                avgClientsPerOrg,
                newSignupsThisMonth,
                retentionCohorts,
            },
        })
    } catch (error) {
        next(error)
    }
}

export const getPlatformHealth = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        // Check database connectivity
        await prisma.$queryRaw`SELECT 1`
        const dbStatus = 'operational'

        // Check if we can query basic data
        const [orgCount, userCount] = await Promise.all([
            prisma.organization.count(),
            prisma.user.count(),
        ])

        res.json({
            success: true,
            health: {
                status: 'healthy',
                timestamp: new Date().toISOString(),
                services: {
                    database: {
                        status: dbStatus,
                        organizations: orgCount,
                        users: userCount,
                    },
                    api: {
                        status: 'operational',
                    },
                },
            },
        })
    } catch (error) {
        res.status(503).json({
            success: false,
            health: {
                status: 'unhealthy',
                timestamp: new Date().toISOString(),
                services: {
                    database: {
                        status: 'down',
                    },
                },
            },
            error: { message: 'Service unavailable', code: 'SERVICE_UNAVAILABLE' },
        })
    }
}

export const getPlatformSettings = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const settings = await prisma.platformSettings.findUnique({
            where: { id: 'global' },
        })

        if (!settings) {
            // Create default settings if none exist
            const defaultSettings = await prisma.platformSettings.create({
                data: {
                    id: 'global',
                    maintenanceMode: false,
                    signupEnabled: true,
                    baseCommission: 0,
                },
            })
            return res.json({
                success: true,
                settings: defaultSettings,
            })
        }

        res.json({
            success: true,
            settings,
        })
    } catch (error) {
        next(error)
    }
}

export const updatePlatformSettings = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { maintenanceMode, signupEnabled, baseCommission, supportEmail, termsVersion, privacyVersion } = req.body

        const oldSettings = await prisma.platformSettings.findUnique({ where: { id: 'global' } })

        const settings = await prisma.platformSettings.upsert({
            where: { id: 'global' },
            update: {
                ...(maintenanceMode !== undefined && { maintenanceMode }),
                ...(signupEnabled !== undefined && { signupEnabled }),
                ...(baseCommission !== undefined && { baseCommission }),
                ...(supportEmail !== undefined && { supportEmail }),
                ...(termsVersion !== undefined && { termsVersion }),
                ...(privacyVersion !== undefined && { privacyVersion }),
            },
            create: {
                id: 'global',
                maintenanceMode: maintenanceMode || false,
                signupEnabled: signupEnabled !== undefined ? signupEnabled : true,
                baseCommission: baseCommission || 0,
                supportEmail,
                termsVersion,
                privacyVersion,
            },
        })

        // Log the audit action
        if (req.userId) {
            await AuditService.logUserAction(req.userId, 'updated', 'Platform Settings', {
                resourceId: 'global',
                details: 'Updated platform settings',
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: {
                    changes: {
                        maintenanceMode: maintenanceMode !== undefined && maintenanceMode !== oldSettings?.maintenanceMode
                            ? { old: oldSettings?.maintenanceMode, new: maintenanceMode }
                            : undefined,
                        signupEnabled: signupEnabled !== undefined && signupEnabled !== oldSettings?.signupEnabled
                            ? { old: oldSettings?.signupEnabled, new: signupEnabled }
                            : undefined,
                    },
                },
            })
        }

        res.json({
            success: true,
            settings,
        })
    } catch (error) {
        next(error)
    }
}

// Payments across platform
export const getAllPayments = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { status, search, organizationId, startDate, endDate, page = '1', limit = '50' } = req.query
        const pageNum = parseInt(page as string, 10)
        const limitNum = parseInt(limit as string, 10)
        const skip = (pageNum - 1) * limitNum

        const where: any = {}
        if (status) {
            where.status = status
        }

        if (organizationId) {
            where.user = {
                organizationId: organizationId as string,
            }
        }

        if (startDate || endDate) {
            where.createdAt = {}
            if (startDate) {
                where.createdAt.gte = new Date(startDate as string)
            }
            if (endDate) {
                where.createdAt.lte = new Date(endDate as string)
            }
        }

        if (search) {
            where.OR = [
                { razorpayOrderId: { contains: search as string, mode: 'insensitive' } },
                { razorpayPaymentId: { contains: search as string, mode: 'insensitive' } },
                { user: { name: { contains: search as string, mode: 'insensitive' } } },
                { user: { email: { contains: search as string, mode: 'insensitive' } } },
            ]
        }

        const [payments, total] = await Promise.all([
            prisma.payment.findMany({
                where,
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            phone: true,
                            organization: {
                                select: {
                                    id: true,
                                    name: true,
                                },
                            },
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limitNum,
            }),
            prisma.payment.count({ where }),
        ])

        res.json({
            success: true,
            data: {
                items: payments,
                pagination: {
                    page: pageNum,
                    pageSize: limitNum,
                    total,
                    totalPages: Math.ceil(total / limitNum),
                },
            },
        })

        // Log the audit action
        if (req.userId) {
            await AuditService.logUserAction(req.userId, 'viewed', 'All Payments', {
                ipAddress: req.ip,
                userAgent: req.get('user-agent'),
                metadata: { filters: { status, search, organizationId, startDate, endDate } },
            })
        }
    } catch (error) {
        next(error)
    }
}

// Subscriptions (derived from organizations - in future could have dedicated subscription model)
export const getAllSubscriptions = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { status, page = '1', limit = '10' } = req.query
        const pageNum = parseInt(page as string, 10)
        const limitNum = parseInt(limit as string, 10)
        const skip = (pageNum - 1) * limitNum

        const where: any = {}
        if (status === 'active') {
            where.isActive = true
        } else if (status === 'inactive') {
            where.isActive = false
        }

        const [organizations, total] = await Promise.all([
            prisma.organization.findMany({
                where,
                include: {
                    _count: {
                        select: {
                            users: true,
                            locations: true,
                        },
                    },
                    locations: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limitNum,
            }),
            prisma.organization.count({ where }),
        ])

        // Transform to subscription-like format
        // In a real app, you'd have a Subscription model with plan details
        const subscriptions = organizations.map((org) => ({
            id: org.id,
            organization: {
                id: org.id,
                name: org.name,
                email: org.email,
                phone: org.phone,
            },
            status: org.isActive ? 'active' : 'inactive',
            locations: org._count.locations,
            clients: org._count.users,
            createdAt: org.createdAt,
            updatedAt: org.updatedAt,
        }))

        res.json({
            success: true,
            data: {
                items: subscriptions,
                pagination: {
                    page: pageNum,
                    pageSize: limitNum,
                    total,
                    totalPages: Math.ceil(total / limitNum),
                },
            },
        })
    } catch (error) {
        next(error)
    }
}

// Audit Logs - Using dedicated AuditLog model
export const getAuditLogs = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { action, status, search, resource, userId, organizationId, page = '1', limit = '50' } = req.query
        const pageNum = parseInt(page as string, 10)
        const limitNum = parseInt(limit as string, 10)
        const skip = (pageNum - 1) * limitNum

        const where: any = {}

        if (action) {
            where.action = { equals: action as string, mode: 'insensitive' }
        }

        if (status) {
            where.status = status as string
        }

        if (resource) {
            where.resource = { equals: resource as string, mode: 'insensitive' }
        }

        if (userId) {
            where.userId = userId as string
        }

        if (organizationId) {
            where.organizationId = organizationId as string
        }

        if (search) {
            where.OR = [
                { details: { contains: search as string, mode: 'insensitive' } },
                { resource: { contains: search as string, mode: 'insensitive' } },
            ]
        }

        const [logs, total] = await Promise.all([
            (prisma as any).auditLog.findMany({
                where,
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            role: true,
                        },
                    },
                    organization: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limitNum,
            }),
            (prisma as any).auditLog.count({ where }),
        ])

        // Transform logs to match frontend format
        const transformedLogs = logs.map((log: any) => ({
            id: log.id,
            timestamp: log.createdAt.toISOString(),
            user: log.user?.name || 'System',
            userRole: log.user?.role?.toLowerCase().replace('_', '_') || 'system',
            organization: log.organization?.name || 'Platform',
            action: log.action,
            resource: log.resource,
            details: log.details || '',
            ipAddress: log.ipAddress || 'N/A',
            status: log.status.toLowerCase(),
        }))

        res.json({
            success: true,
            data: {
                items: transformedLogs,
                pagination: {
                    page: pageNum,
                    pageSize: limitNum,
                    total,
                    totalPages: Math.ceil(total / limitNum),
                },
            },
        })
    } catch (error) {
        next(error)
    }
}
