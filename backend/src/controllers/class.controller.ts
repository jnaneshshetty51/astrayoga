import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

export const getClasses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { instructorId, date, locationId } = req.query

    const where: any = {}
    if (instructorId) where.instructorId = instructorId as string
    if (locationId) where.locationId = locationId as string
    if (date) {
      const startOfDay = new Date(date as string)
      startOfDay.setHours(0, 0, 0, 0)
      const endOfDay = new Date(date as string)
      endOfDay.setHours(23, 59, 59, 999)
      where.startTime = {
        gte: startOfDay,
        lte: endOfDay,
      }
    }

    const classes = await prisma.class.findMany({
      where,
      include: {
        instructor: {
          select: { id: true, name: true, email: true },
        },
        location: {
          select: { id: true, name: true },
        },
        _count: {
          select: { bookings: true },
        },
      },
      orderBy: { startTime: 'asc' },
    })

    res.json({
      success: true,
      classes,
    })
  } catch (error) {
    next(error)
  }
}

export const getClassById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    const classItem = await prisma.class.findUnique({
      where: { id },
      include: {
        instructor: {
          select: { id: true, name: true, email: true },
        },
        location: {
          select: { id: true, name: true },
        },
        bookings: {
          include: {
            user: {
              select: { id: true, name: true, email: true },
            },
          },
        },
      },
    })

    if (!classItem) {
      return res.status(404).json({
        success: false,
        error: { message: 'Class not found', code: 'NOT_FOUND' },
      })
    }

    res.json({
      success: true,
      class: classItem,
    })
  } catch (error) {
    next(error)
  }
}

export const createClass = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { name, description, startTime, endTime, capacity, price, instructorId, locationId } = req.body

    const classItem = await prisma.class.create({
      data: {
        name,
        description,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        capacity: parseInt(capacity) || 20,
        price: parseFloat(price) || 0,
        instructorId: instructorId || req.userId!,
        locationId,
      },
      include: {
        instructor: {
          select: { id: true, name: true },
        },
      },
    })

    res.status(201).json({
      success: true,
      class: classItem,
    })
  } catch (error) {
    next(error)
  }
}

export const updateClass = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params
    const { name, description, startTime, endTime, capacity, price, status } = req.body

    const classItem = await prisma.class.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(startTime && { startTime: new Date(startTime) }),
        ...(endTime && { endTime: new Date(endTime) }),
        ...(capacity && { capacity: parseInt(capacity) }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(status && { status }),
      },
    })

    res.json({
      success: true,
      class: classItem,
    })
  } catch (error) {
    next(error)
  }
}

export const deleteClass = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    await prisma.class.delete({
      where: { id },
    })

    res.json({
      success: true,
      message: 'Class deleted successfully',
    })
  } catch (error) {
    next(error)
  }
}

