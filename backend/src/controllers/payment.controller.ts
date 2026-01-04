import { Request, Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

export const getPayments = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const payments = await prisma.payment.findMany({
      where: req.userRole === 'CLIENT' ? { userId: req.userId } : {},
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json({
      success: true,
      payments,
    })
  } catch (error) {
    next(error)
  }
}

export const createPayment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { amount, mode, description, razorpayOrderId } = req.body

    const payment = await prisma.payment.create({
      data: {
        userId: req.userId!,
        amount: parseFloat(amount),
        mode: mode || 'ONLINE',
        status: 'PENDING',
        razorpayOrderId,
        description,
      },
    })

    res.status(201).json({
      success: true,
      payment,
    })
  } catch (error) {
    next(error)
  }
}

export const verifyPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body

    // In production, verify Razorpay signature
    // For now, just update payment status

    const payment = await prisma.payment.updateMany({
      where: {
        razorpayOrderId,
      },
      data: {
        razorpayPaymentId,
        razorpaySignature,
        status: 'SUCCESS',
      },
    })

    res.json({
      success: true,
      payment,
    })
  } catch (error) {
    next(error)
  }
}

