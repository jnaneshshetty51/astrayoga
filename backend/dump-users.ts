import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            email: true,
            phone: true,
            name: true,
            role: true,
            isActive: true,
        }
    })

    console.log('--- DATABASE USERS ---')
    console.table(users)
    process.exit(0)
}

main().catch(err => {
    console.error(err)
    process.exit(1)
})
