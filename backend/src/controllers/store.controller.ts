import { Response, NextFunction } from 'express'
import prisma from '../config/database.js'
import { AuthRequest } from '../middleware/auth.js'

/**
 * Get all available products in the affiliate catalog
 */
export const getStoreProducts = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { search, category } = req.query

        const products = await prisma.storeProduct.findMany({
            where: {
                isActive: true,
                ...(category ? { category: String(category) } : {}),
                ...(search ? {
                    OR: [
                        { name: { contains: String(search), mode: 'insensitive' } },
                        { description: { contains: String(search), mode: 'insensitive' } }
                    ]
                } : {})
            }
        })

        res.json({
            success: true,
            data: products
        })
    } catch (error) {
        next(error)
    }
}

/**
 * Process an affiliate sale (Internal/Webhook simulation)
 * In a real scenario, this would be called by the e-commerce system
 */
export const processAffiliateSale = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        const { organizationId, productId, orderAmount } = req.body

        const product = await prisma.storeProduct.findUnique({
            where: { id: productId }
        })

        if (!product) {
            return res.status(404).json({
                success: false,
                error: { message: 'Product not found', code: 'NOT_FOUND' }
            })
        }

        const commissionEarned = (Number(orderAmount) * Number(product.commission)) / 100

        const result = await prisma.$transaction([
            prisma.affiliateOrder.create({
                data: {
                    organizationId,
                    productId,
                    orderAmount: Number(orderAmount),
                    commissionEarned,
                    status: 'COMPLETED'
                }
            }),
            prisma.organization.update({
                where: { id: organizationId },
                data: {
                    commissionBalance: { increment: commissionEarned }
                }
            })
        ])

        res.json({
            success: true,
            data: result[0]
        })
    } catch (error) {
        next(error)
    }
}
