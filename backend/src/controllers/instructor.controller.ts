import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

export const getInstructors = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const instructors = await prisma.user.findMany({
      where: {
        role: 'INSTRUCTOR',
      },
      include: {
        _count: {
          select: { instructorClasses: true },
        },
      },
      orderBy: { name: 'asc' },
    })

    res.json({
      success: true,
      instructors,
    })
  } catch (error) {
    next(error)
  }
}

export const getInstructorById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    const instructor = await prisma.user.findUnique({
      where: { id, role: 'INSTRUCTOR' },
      include: {
        instructorClasses: {
          include: {
            location: {
              select: { id: true, name: true },
            },
            _count: {
              select: { bookings: true },
            },
          },
          orderBy: { startTime: 'desc' },
        },
      },
    })

    if (!instructor) {
      return res.status(404).json({
        success: false,
        error: { message: 'Instructor not found', code: 'NOT_FOUND' },
      })
    }

    res.json({
      success: true,
      instructor,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Get dashboard stats for an instructor
 */
export const getInstructorDashboardStats = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { userId: instructorId } = req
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
      }),
    ])

    const weeklyEarnings = weeklyClasses.length * 500 // Assuming 500 per class for now

    res.json({
      success: true,
      stats: {
        todaysClassCount: todaysClasses.length,
        weeklyClassCount: weeklyClasses.length,
        weeklyEarnings,
        performance: {
          rating: 4.8,
          totalReviews: 96,
          reliability: 98,
          popularity: 85,
        }
      },
    })
  } catch (error) {
    next(error)
  }
}


