import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'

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

