import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'
import { InstructorService } from '../services/instructor.service.js'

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
        instructorProfile: true
      } as any,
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
    if (!instructorId) throw new Error('Unauthorized')

    const stats = await InstructorService.getDashboardStats(instructorId)

    res.json({
      success: true,
      stats,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Update instructor profile
 */
export const updateInstructorProfile = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { userId: instructorId } = req
    if (!instructorId) throw new Error('Unauthorized')

    const profile = await InstructorService.updateProfile(instructorId, req.body)

    res.json({
      success: true,
      profile,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Student Notes
 */
export const getStudentNotes = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { userId: instructorId } = req
    const { studentId } = req.params
    if (!instructorId) throw new Error('Unauthorized')

    const notes = await InstructorService.getStudentNotes(instructorId, studentId)

    res.json({
      success: true,
      notes,
    })
  } catch (error) {
    next(error)
  }
}

export const addStudentNote = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { userId: instructorId } = req
    const { studentId } = req.params
    const { content } = req.body
    if (!instructorId) throw new Error('Unauthorized')

    const note = await InstructorService.addStudentNote(instructorId, studentId, content)

    res.json({
      success: true,
      note,
    })
  } catch (error) {
    next(error)
  }
}

/**
 * Substitute Marketplace
 */
export const getSubstituteRequests = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const requests = await InstructorService.getSubstituteRequests()

    res.json({
      success: true,
      requests,
    })
  } catch (error) {
    next(error)
  }
}

export const createSubstituteRequest = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { userId: instructorId } = req
    const { classId, reason } = req.body
    if (!instructorId) throw new Error('Unauthorized')

    const request = await InstructorService.createSubstituteRequest(instructorId, classId, reason)

    res.json({
      success: true,
      request,
    })
  } catch (error) {
    next(error)
  }
}

export const getSocialMediaPack = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { userId: instructorId } = req
    if (!instructorId) throw new Error('Unauthorized')

    const pack = await InstructorService.getSocialMediaPack(instructorId)

    res.json({
      success: true,
      data: pack,
    })
  } catch (error) {
    next(error)
  }
}


