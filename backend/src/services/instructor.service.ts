import prisma from '../config/database.js'
import { Decimal } from '@prisma/client/runtime/library'

export const InstructorService = {
    /**
     * Get comprehensive dashboard stats for an instructor
     */
    async getDashboardStats(instructorId: string) {
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        const endOfToday = new Date()
        endOfToday.setHours(23, 59, 59, 999)

        const startOfWeek = new Date()
        startOfWeek.setDate(today.getDate() - today.getDay())
        startOfWeek.setHours(0, 0, 0, 0)

        const [
            todaysClasses,
            weeklyClasses,
            profile,
            recentReviews,
        ] = await Promise.all([
            prisma.class.findMany({
                where: {
                    instructorId,
                    startTime: { gte: today, lte: endOfToday },
                },
                include: { _count: { select: { bookings: true } } }
            }),
            prisma.class.findMany({
                where: {
                    instructorId,
                    startTime: { gte: startOfWeek, lte: endOfToday },
                },
                include: { _count: { select: { bookings: true } } }
            }),
            (prisma as any).instructorProfile.findUnique({
                where: { instructorId },
            }),
            (prisma as any).review.findMany({
                where: { instructorId },
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: { user: { select: { name: true, avatar: true } } }
            })
        ])

        // Calculate earnings with bonus logic
        let weeklyEarnings = 0
        const baseRate = profile?.baseRate ? Number(profile.baseRate) : 500
        const bonusThreshold = profile?.bonusThreshold || 80
        const bonusAmount = profile?.bonusAmount ? Number(profile.bonusAmount) : 200

        weeklyClasses.forEach((cls: any) => {
            const occupancy = cls.capacity > 0 ? (cls._count.bookings / cls.capacity) * 100 : 0
            weeklyEarnings += baseRate
            if (occupancy >= bonusThreshold) {
                weeklyEarnings += bonusAmount
            }
        })

        return {
            todaysClassCount: todaysClasses.length,
            weeklyClassCount: weeklyClasses.length,
            weeklyEarnings,
            performance: {
                rating: profile?.rating ? Number(profile.rating) : 5.0,
                totalReviews: (profile as any)?.totalReviews || 0,
                reliability: (profile as any)?.reliability || 100,
                popularity: (profile as any)?.popularity || 0,
            },
            recentReviews: recentReviews.map((r: any) => ({
                id: r.id,
                rating: r.rating,
                comment: r.comment,
                userName: r.isAnonymous ? 'Anonymous' : r.user.name,
                userAvatar: r.isAnonymous ? null : r.user.avatar,
                createdAt: r.createdAt
            }))
        }
    },

    /**
     * Update instructor profile
     */
    async updateProfile(instructorId: string, data: any) {
        return (prisma as any).instructorProfile.upsert({
            where: { instructorId },
            update: data,
            create: {
                instructorId,
                ...data
            }
        })
    },

    /**
     * Student Notes Management
     */
    async getStudentNotes(instructorId: string, userId: string) {
        return (prisma as any).instructorNote.findMany({
            where: { instructorId, userId },
            orderBy: { createdAt: 'desc' }
        })
    },

    async addStudentNote(instructorId: string, userId: string, content: string) {
        return (prisma as any).instructorNote.create({
            data: { instructorId, userId, content }
        })
    },

    /**
     * Substitute Marketplace
     */
    async getSubstituteRequests() {
        return (prisma as any).substituteRequest.findMany({
            where: { status: 'OPEN' },
            include: {
                class: {
                    include: {
                        instructor: { select: { name: true, avatar: true } },
                        location: { select: { name: true } }
                    }
                }
            },
            orderBy: { createdAt: 'desc' }
        })
    },

    async createSubstituteRequest(instructorId: string, classId: string, reason: string) {
        return (prisma as any).substituteRequest.create({
            data: {
                classId,
                requesterId: instructorId,
                reason,
                status: 'OPEN'
            }
        })
    },

    /**
     * Branding & Marketing
     */
    async getSocialMediaPack(instructorId: string) {
        // Mocking a generative AI response for a social media pack
        return {
            packName: "Vinyasa Flow Pro Pack",
            generatedAt: new Date(),
            assets: [
                { type: 'STORY', url: '/assets/mock/story-1.jpg', caption: 'Join my morning flow! ✨' },
                { type: 'POST', url: '/assets/mock/post-1.jpg', caption: 'Finding balance on and off the mat.' },
                { type: 'REEL_COVER', url: '/assets/mock/reel-1.jpg', caption: 'Advanced Asana Workshop' }
            ]
        }
    }
}
