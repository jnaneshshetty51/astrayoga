import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

export const getBookings = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const bookings = await prisma.booking.findMany({
      where: req.userRole === 'CLIENT' ? { userId: req.userId } : {},
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
        class: {
          include: {
            instructor: {
              select: { id: true, name: true },
            },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json({
      success: true,
      bookings,
    })
  } catch (error) {
    next(error)
  }
}

export const createBooking = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { classId } = req.body

    // Check if class exists and has capacity
    const classItem = await prisma.class.findUnique({
      where: { id: classId },
      include: {
        _count: {
          select: { bookings: true },
        },
      },
    })

    if (!classItem) {
      return res.status(404).json({
        success: false,
        error: { message: 'Class not found', code: 'NOT_FOUND' },
      })
    }

    if (classItem._count.bookings >= classItem.capacity) {
      return res.status(400).json({
        success: false,
        error: { message: 'Class is full', code: 'CLASS_FULL' },
      })
    }

    const booking = await prisma.booking.create({
      data: {
        userId: req.userId!,
        classId,
        status: 'CONFIRMED',
      },
      include: {
        class: {
          include: {
            instructor: {
              select: { id: true, name: true },
            },
          },
        },
      },
    })

    res.status(201).json({
      success: true,
      booking,
    })
  } catch (error) {
    next(error)
  }
}

export const cancelBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    const booking = await prisma.booking.update({
      where: { id },
      data: {
        status: 'CANCELLED',
      },
    })

    res.json({
      success: true,
      booking,
    })
  } catch (error) {
    next(error)
  }
}

