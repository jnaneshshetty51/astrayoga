import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'

export const getClients = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const clients = await prisma.user.findMany({
      where: {
        role: 'CLIENT',
      },
      include: {
        memberships: {
          where: {
            status: 'ACTIVE',
          },
          orderBy: { endDate: 'desc' },
          take: 1,
        },
        _count: {
          select: { bookings: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json({
      success: true,
      clients,
    })
  } catch (error) {
    next(error)
  }
}

export const getClientById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    const client = await prisma.user.findUnique({
      where: { id, role: 'CLIENT' },
      include: {
        memberships: {
          orderBy: { createdAt: 'desc' },
        },
        bookings: {
          include: {
            class: {
              include: {
                instructor: {
                  select: { id: true, name: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        payments: {
          orderBy: { createdAt: 'desc' },
        },
      },
    })

    if (!client) {
      return res.status(404).json({
        success: false,
        error: { message: 'Client not found', code: 'NOT_FOUND' },
      })
    }

    res.json({
      success: true,
      client,
    })
  } catch (error) {
    next(error)
  }
}

