import prisma from '../config/database.js'

export type AuditLogStatus = 'SUCCESS' | 'WARNING' | 'ERROR' | 'INFO'

export interface CreateAuditLogParams {
    userId?: string
    organizationId?: string
    action: string
    resource: string
    resourceId?: string
    details?: string
    ipAddress?: string
    userAgent?: string
    status?: AuditLogStatus
    metadata?: Record<string, any>
}

export class AuditService {
    /**
     * Create an audit log entry
     */
    static async log(params: CreateAuditLogParams) {
        try {
            return await (prisma as any).auditLog.create({
                data: {
                    userId: params.userId,
                    organizationId: params.organizationId,
                    action: params.action,
                    resource: params.resource,
                    resourceId: params.resourceId,
                    details: params.details,
                    ipAddress: params.ipAddress,
                    userAgent: params.userAgent,
                    status: params.status || 'SUCCESS',
                    metadata: params.metadata || undefined,
                },
            })
        } catch (error) {
            // Log error but don't throw - audit logging should not break the main flow
            console.error('Failed to create audit log:', error)
            return null
        }
    }

    /**
     * Log a user action
     */
    static async logUserAction(
        userId: string,
        action: string,
        resource: string,
        options?: {
            resourceId?: string
            details?: string
            ipAddress?: string
            userAgent?: string
            status?: AuditLogStatus
            metadata?: Record<string, any>
        }
    ) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { organizationId: true },
        })

        return this.log({
            userId,
            organizationId: user?.organizationId || undefined,
            action,
            resource,
            resourceId: options?.resourceId,
            details: options?.details,
            ipAddress: options?.ipAddress,
            userAgent: options?.userAgent,
            status: options?.status,
            metadata: options?.metadata,
        })
    }

    /**
     * Log a system action
     */
    static async logSystemAction(
        action: string,
        resource: string,
        options?: {
            resourceId?: string
            details?: string
            status?: AuditLogStatus
            metadata?: Record<string, any>
        }
    ) {
        return this.log({
            action,
            resource,
            resourceId: options?.resourceId,
            details: options?.details,
            status: options?.status,
            metadata: options?.metadata,
        })
    }

    /**
     * Log an organization action
     */
    static async logOrganizationAction(
        organizationId: string,
        action: string,
        resource: string,
        options?: {
            userId?: string
            resourceId?: string
            details?: string
            ipAddress?: string
            userAgent?: string
            status?: AuditLogStatus
            metadata?: Record<string, any>
        }
    ) {
        return this.log({
            userId: options?.userId,
            organizationId,
            action,
            resource,
            resourceId: options?.resourceId,
            details: options?.details,
            ipAddress: options?.ipAddress,
            userAgent: options?.userAgent,
            status: options?.status,
            metadata: options?.metadata,
        })
    }
}

