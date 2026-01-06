import { PrismaClient, UserRole, SubscriptionStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const DEFAULT_PASSWORD = 'AstraYoga@2026';

async function main() {
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10);

    console.log('--- SEEDING TEST USERS ---');

    // 1. Super Admin
    await prisma.user.upsert({
        where: { email: 'superadmin@astrayoga.in' },
        update: { password: hashedPassword, role: 'SUPER_ADMIN', name: 'Global Admin' },
        create: {
            email: 'superadmin@astrayoga.in',
            password: hashedPassword,
            name: 'Global Admin',
            role: 'SUPER_ADMIN',
        },
    });
    console.log('✔ Super Admin created: superadmin@astrayoga.in');

    // Helper to create Org + Admin
    async function seedOrg(name: string, email: string, status: SubscriptionStatus) {
        const org = await prisma.organization.upsert({
            where: { name }, // Assuming name is unique enough for seeding, or just use upsert with a better key if exists
            update: { subscriptionStatus: status },
            create: {
                name,
                email: `contact@${name.toLowerCase().replace(/\s/g, '')}.com`,
                subscriptionStatus: status,
                trialEndAt: status === 'TRIAL_ACTIVE' ? new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) : null,
            },
        });

        await prisma.user.upsert({
            where: { email },
            update: { password: hashedPassword, role: 'ORG_ADMIN', organizationId: org.id },
            create: {
                email,
                password: hashedPassword,
                name: `${name} Owner`,
                role: 'ORG_ADMIN',
                organizationId: org.id,
            },
        });
        return org;
    }

    // 2. Paid Studio Owner
    const paidOrg = await seedOrg('Elite Yoga Studio', 'owner@eliteyoga.com', 'ACTIVE_PAID');
    console.log('✔ Paid Org Admin created: owner@eliteyoga.com');

    // 3. Trial User
    await seedOrg('Prana Yoga trial', 'trial@pranayoga.com', 'TRIAL_ACTIVE');
    console.log('✔ Trial Org Admin created: trial@pranayoga.com');

    // 4. Free User (Locked)
    await seedOrg('Simple Yoga Free', 'free@simpleyoga.com', 'FREE');
    console.log('✔ Free Org Admin created: free@simpleyoga.com');

    // 5. Past Due User
    await seedOrg('Debt Yoga Studio', 'pastdue@debtyoga.com', 'PAST_DUE');
    console.log('✔ Past Due Org Admin created: pastdue@debtyoga.com');

    // 6. Finance Role
    await prisma.user.upsert({
        where: { email: 'finance@eliteyoga.com' },
        update: { password: hashedPassword, role: 'FINANCE', organizationId: paidOrg.id },
        create: {
            email: 'finance@eliteyoga.com',
            password: hashedPassword,
            name: 'Finance Manager',
            role: 'FINANCE',
            organizationId: paidOrg.id,
        },
    });
    console.log('✔ Finance User created: finance@eliteyoga.com');

    // 7. Instructor Role
    await prisma.user.upsert({
        where: { email: 'instructor@eliteyoga.com' },
        update: { password: hashedPassword, role: 'INSTRUCTOR', organizationId: paidOrg.id },
        create: {
            email: 'instructor@eliteyoga.com',
            password: hashedPassword,
            name: 'Senior Instructor',
            role: 'INSTRUCTOR',
            organizationId: paidOrg.id,
        },
    });
    console.log('✔ Instructor User created: instructor@eliteyoga.com');

    // 8. Client/Student Role
    await prisma.user.upsert({
        where: { email: 'client@eliteyoga.com' },
        update: { password: hashedPassword, role: 'CLIENT', organizationId: paidOrg.id },
        create: {
            email: 'client@eliteyoga.com',
            password: hashedPassword,
            name: 'Regular Student',
            role: 'CLIENT',
            organizationId: paidOrg.id,
        },
    });
    console.log('✔ Client User created: client@eliteyoga.com');

    console.log('\n--- ALL TEST USERS SEEDED SUCCESSFULLY ---');
    console.log('Password for all: AstraYoga@2026');
    process.exit(0);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
