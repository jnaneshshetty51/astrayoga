import prisma from '../config/database.js';

export class AnalyticsService {
    /**
     * Calculates organization retention cohorts for the platform (Super Admin)
     * Groups organizations by their join month and tracks their activity over time.
     */
    static async getOrganizationRetentionCohorts() {
        // Get all organizations with their first and last activity
        const organizations = await prisma.organization.findMany({
            select: {
                id: true,
                createdAt: true,
                isActive: true,
                users: {
                    select: {
                        id: true,
                        createdAt: true,
                    },
                    take: 1,
                    orderBy: { createdAt: 'asc' }
                }
            }
        });

        // Group by month
        const cohorts: Record<string, { total: number; retained: number[] }> = {};
        const now = new Date();

        for (const org of organizations) {
            const joinDate = new Date(org.createdAt);
            const cohortMonth = `${joinDate.getFullYear()}-${String(joinDate.getMonth() + 1).padStart(2, '0')}`;

            if (!cohorts[cohortMonth]) {
                cohorts[cohortMonth] = { total: 0, retained: Array(12).fill(0) };
            }

            cohorts[cohortMonth].total++;

            // For each month after joining, check if "active"
            // Simple logic: if org is active and not deleted, consider it retained for all months until now
            // In a real high-fidelity app, we'd check for specific login/audit logs per month.
            const monthsSinceJoin = (now.getFullYear() - joinDate.getFullYear()) * 12 + (now.getMonth() - joinDate.getMonth());

            for (let i = 0; i <= Math.min(monthsSinceJoin, 11); i++) {
                if (org.isActive) {
                    cohorts[cohortMonth].retained[i]++;
                }
            }
        }

        return Object.entries(cohorts).map(([month, data]) => ({
            month,
            total: data.total,
            retention: data.retained.map(count => data.total > 0 ? Math.round((count / data.total) * 100) : 0)
        })).sort((a, b) => b.month.localeCompare(a.month)).slice(0, 6); // Last 6 months
    }

    /**
     * Calculates client retention cohorts for a specific studio (Studio Owner)
     * Groups clients by their first booking month.
     */
    static async getClientRetentionCohorts(organizationId: string) {
        // 1. Get all clients for the organization
        const clients = await prisma.user.findMany({
            where: {
                organizationId,
                role: 'CLIENT'
            },
            include: {
                attendance: {
                    select: {
                        checkInTime: true
                    },
                    orderBy: {
                        checkInTime: 'asc'
                    }
                }
            }
        });

        const cohorts: Record<string, { total: number; retained: number[] }> = {};
        const now = new Date();

        for (const client of clients) {
            if (client.attendance.length === 0) continue;

            const firstActivity = new Date(client.attendance[0].checkInTime);
            const cohortMonth = `${firstActivity.getFullYear()}-${String(firstActivity.getMonth() + 1).padStart(2, '0')}`;

            if (!cohorts[cohortMonth]) {
                cohorts[cohortMonth] = { total: 0, retained: Array(6).fill(0) };
            }

            cohorts[cohortMonth].total++;

            // Check activity in subsequent months
            const uniqueMonthsActive = new Set(
                client.attendance.map(a => {
                    const d = new Date(a.checkInTime);
                    return (d.getFullYear() - firstActivity.getFullYear()) * 12 + (d.getMonth() - firstActivity.getMonth());
                })
            );

            for (let i = 0; i < 6; i++) {
                if (uniqueMonthsActive.has(i)) {
                    cohorts[cohortMonth].retained[i]++;
                }
            }
        }

        return Object.entries(cohorts).map(([month, data]) => ({
            month,
            total: data.total,
            retention: data.retained.map(count => data.total > 0 ? Math.round((count / data.total) * 100) : 0)
        })).sort((a, b) => b.month.localeCompare(a.month)).slice(0, 6);
    }
}
