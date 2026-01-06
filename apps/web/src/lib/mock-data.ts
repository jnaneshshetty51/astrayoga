export const MOCK_PLATFORM_STATS = {
    totalOrganizations: 42,
    activeOrganizations: 38,
    totalClients: 12480,
    totalClasses: 856,
    totalBookings: 45210,
    totalRevenue: 24500000,
    revenueThisPeriod: 3200000,
    avgRevenuePerOrg: 583333,
    avgClientsPerOrg: 297,
    newSignupsThisMonth: 5,
    retentionCohorts: [
        { month: '2025-07', total: 100, retention: [100, 95, 90, 88, 85, 82] },
        { month: '2025-08', total: 120, retention: [100, 92, 88, 85, 80] },
        { month: '2025-09', total: 150, retention: [100, 94, 90, 86] },
        { month: '2025-10', total: 180, retention: [100, 96, 92] },
        { month: '2025-11', total: 200, retention: [100, 98] },
        { month: '2025-12', total: 220, retention: [100] },
    ]
};

export const MOCK_ORGANIZATIONS = {
    items: [
        { id: '1', name: 'Serenity Yoga Studio', email: 'contact@serenityyoga.com', phone: '+91 98765 43210', address: 'Indiranagar, Bangalore', isActive: true, createdAt: '2025-01-15T10:00:00Z', updatedAt: '2025-12-01T10:00:00Z', _count: { users: 12, locations: 2, classes: 45 } },
        { id: '2', name: 'Soul Full Yoga', email: 'hello@soulfull.in', phone: '+91 98765 43211', address: 'Bandra West, Mumbai', isActive: true, createdAt: '2025-02-20T10:00:00Z', updatedAt: '2025-12-05T10:00:00Z', _count: { users: 8, locations: 1, classes: 30 } },
        { id: '3', name: 'Zen Flow Academy', email: 'info@zenflow.com', phone: '+91 98765 43212', address: 'Rishikesh, Uttarakhand', isActive: true, createdAt: '2025-03-10T10:00:00Z', updatedAt: '2025-12-10T10:00:00Z', _count: { users: 25, locations: 3, classes: 120 } },
        { id: '4', name: 'Pranic Healing Center', email: 'admin@pranic.in', phone: '+91 98765 43213', address: 'Jubilee Hills, Hyderabad', isActive: false, createdAt: '2025-04-05T10:00:00Z', updatedAt: '2025-11-20T10:00:00Z', _count: { users: 5, locations: 1, classes: 15 } },
        { id: '5', name: 'Himalayan Yoga Bliss', email: 'contact@himalayanbliss.com', phone: '+91 98765 43214', address: 'Manali, Himachal Pradesh', isActive: true, createdAt: '2025-05-12T10:00:00Z', updatedAt: '2025-12-15T10:00:00Z', _count: { users: 15, locations: 2, classes: 60 } },
    ],
    total: 5,
    page: 1,
    pageSize: 10,
    totalPages: 1
};

export const MOCK_USERS = [
    { id: 'u1', name: 'Nina Sharma', email: 'nina@astrayoga.com', role: 'Owner', studio: 'Serenity Yoga', status: 'Active', lastLogin: '2 hours ago' },
    { id: 'u2', name: 'Vikram Singh', email: 'vikram@soulstudio.com', role: 'Owner', studio: 'Soul Studio', status: 'Active', lastLogin: '5 hours ago' },
    { id: 'u3', name: 'Amit Patel', email: 'amit@zenflows.in', role: 'Instructor', studio: 'Zen Flows', status: 'Pending', lastLogin: 'Never' },
    { id: 'u4', name: 'Priya Das', email: 'priya@himalayanbliss.com', role: 'Instructor', studio: 'Himalayan Yoga Bliss', status: 'Active', lastLogin: '1 day ago' },
    { id: 'u5', name: 'Rahul Reddy', email: 'rahul@serenityyoga.com', role: 'Staff', studio: 'Serenity Yoga', status: 'Active', lastLogin: '1 hour ago' },
];

export const MOCK_SUBSCRIPTIONS = [
    { id: 's1', organization: { id: '1', name: 'Serenity Yoga Studio', email: 'contact@serenityyoga.com' }, status: 'active', locations: 2, clients: 450, createdAt: '2025-01-15T10:00:00Z', updatedAt: '2025-12-01T10:00:00Z' },
    { id: 's2', organization: { id: '2', name: 'Soul Full Yoga', email: 'hello@soulfull.in' }, status: 'active', locations: 1, clients: 210, createdAt: '2025-02-20T10:00:00Z', updatedAt: '2025-12-05T10:00:00Z' },
    { id: 's3', organization: { id: '3', name: 'Zen Flow Academy', email: 'info@zenflow.com' }, status: 'suspended', locations: 3, clients: 1200, createdAt: '2025-03-10T10:00:00Z', updatedAt: '2025-12-10T10:00:00Z' },
];

export const MOCK_PAYMENTS = {
    items: [
        { id: 'p1', userId: 'u1', amount: 499900, currency: 'INR', status: 'captured', mode: 'upi', razorpayPaymentId: 'pay_ABC123', razorpayOrderId: 'order_ABC123', createdAt: '2025-12-20T10:00:00Z', user: { id: 'u1', name: 'Nina Sharma', email: 'nina@serenity.com', organization: { id: '1', name: 'Serenity Yoga' } } },
        { id: 'p2', userId: 'u2', amount: 299900, currency: 'INR', status: 'captured', mode: 'card', razorpayPaymentId: 'pay_DEF456', razorpayOrderId: 'order_DEF456', createdAt: '2025-12-21T11:30:00Z', user: { id: 'u2', name: 'Vikram Singh', email: 'vikram@soul.com', organization: { id: '2', name: 'Soul Full Yoga' } } },
        { id: 'p3', userId: 'u3', amount: 999900, currency: 'INR', status: 'failed', mode: 'netbanking', razorpayPaymentId: null, razorpayOrderId: 'order_GHI789', createdAt: '2025-12-22T09:15:00Z', user: { id: 'u3', name: 'Amit Patel', email: 'amit@zen.com', organization: { id: '3', name: 'Zen Flow Academy' } } },
    ],
    total: 3,
    page: 1,
    pageSize: 10,
    totalPages: 1
};

export const MOCK_MARKETPLACE_PRODUCTS = [
    { id: 'pr1', name: 'Eco-Friendly Yoga Mat', category: 'Equipment', price: 1200, stock: 45, status: 'In Stock', supplier: 'YogaGear India' },
    { id: 'pr2', name: 'Organic Cotton Leggings', category: 'Apparel', price: 1800, stock: 12, status: 'Low Stock', supplier: 'StyleFlow' },
    { id: 'pr3', name: 'Meditation Cushion Set', category: 'Accessories', price: 2500, stock: 80, status: 'In Stock', supplier: 'ZenHomes' },
    { id: 'pr4', name: 'Copper Water Bottle', category: 'Wellness', price: 950, stock: 0, status: 'Out of Stock', supplier: 'PureDrops' },
];

export const MOCK_AUDIT_LOGS = {
    items: [
        { id: 'l1', timestamp: '2025-12-30T10:00:00Z', resource: 'Organization', action: 'Update', details: 'Updated status for Zen Flow Academy to Suspended', organization: 'AstraYoga Platform', user: 'Admin User', userRole: 'Super Admin' },
        { id: 'l2', timestamp: '2025-12-30T09:30:00Z', resource: 'Settings', action: 'Change', details: 'Modified base commission to 12%', organization: 'AstraYoga Platform', user: 'Admin User', userRole: 'Super Admin' },
        { id: 'l3', timestamp: '2025-12-29T15:00:00Z', resource: 'User', action: 'Delete', details: 'Removed user ID u99 from platform', organization: 'AstraYoga Platform', user: 'Security Team', userRole: 'Admin' },
    ],
    total: 3,
    page: 1,
    pageSize: 10,
    totalPages: 1
};

export const MOCK_SUPPORT_TICKETS = [
    { id: 't1', subject: 'Login issue for instructors', priority: 'High', status: 'Open', category: 'Technical', organization: 'Soul Full Yoga', user: 'Vikram Singh', time: '10 mins ago' },
    { id: 't2', subject: 'Refund request for cancelled class', priority: 'Medium', status: 'In Progress', category: 'Billing', organization: 'Zen Flow Academy', user: 'Amit Patel', time: '2 hours ago' },
    { id: 't3', subject: 'Enquiry about custom branding', priority: 'Low', status: 'Resolved', category: 'General', organization: 'Serenity Yoga Studio', user: 'Nina Sharma', time: '1 day ago' },
];

export const MOCK_AFFILIATES = [
    { id: 'af1', name: 'Yoga Influencer A', code: 'YOGA20', referrals: 145, revenue: 58000, status: 'Active' },
    { id: 'af2', name: 'Fitness Blog India', code: 'FITINDIA', referrals: 89, revenue: 35000, status: 'Active' },
    { id: 'af3', name: 'Local Studio Partner', code: 'LOCALSTUDIO', referrals: 12, revenue: 4500, status: 'Inactive' },
];

export const MOCK_CAMPAIGNS = [
    { id: 'c1', name: 'New Year 2026 Promo', channel: 'Email', status: 'Running', sent: 5000, conversion: '4.2%', roi: '3.5x' },
    { id: 'c2', name: 'Winter Yoga Retreat Ads', channel: 'Social Media', status: 'Draft', sent: 0, conversion: '0%', roi: '0x' },
    { id: 'c3', name: 'Reactivation Campaign', channel: 'SMS', status: 'Completed', sent: 1200, conversion: '8.5%', roi: '12x' },
];

export const MOCK_ORG_STATS = {
    totalLocations: 3,
    activeLocations: 3,
    totalClients: 1850,
    totalInstructors: 12,
    monthlyRevenue: 450000,
    revenueGrowth: 15,
};

export const MOCK_REVENUE_HISTORY = [
    { id: 'tx1', source: 'Membership Subscription', date: '2026-01-05T10:30:00Z', amount: 4999, status: 'SUCCESS', type: 'RECURRING' },
    { id: 'tx2', source: 'AstraYoga Mat Sale', date: '2026-01-05T12:45:00Z', amount: 2500, status: 'SUCCESS', type: 'AFFILIATE' },
    { id: 'tx3', source: 'Workshop Booking', date: '2026-01-04T15:20:00Z', amount: 1500, status: 'SUCCESS', type: 'ONE_TIME' },
    { id: 'tx4', source: 'Private Session', date: '2026-01-04T09:15:00Z', amount: 3000, status: 'SUCCESS', type: 'ONE_TIME' },
    { id: 'tx5', source: 'Membership Subscription', date: '2026-01-03T18:00:00Z', amount: 4999, status: 'PENDING', type: 'RECURRING' },
];

export const MOCK_MARKETING_SERVICES = [
    { id: 'ms1', name: 'Lead Generation Pro', type: 'Ads', description: 'Social media ad campaigns targeting local yoga enthusiasts.', price: 15000 },
    { id: 'ms2', name: 'Instagram Branding Pack', type: 'Social', description: 'Premium visual content and post scheduling for 30 days.', price: 8000 },
    { id: 'ms3', name: 'WhatsApp Automation', type: 'Automation', description: 'AI-driven chat workflows for booking and retention.', price: 5000 },
    { id: 'ms4', name: 'Studio SEO Audit', type: 'Other', description: 'Comprehensive audit to improve local search rankings.', price: 3000 },
];

export const MOCK_AUTOMATION_RULES = [
    {
        id: 1,
        name: 'Renewal Reminder - 7 Days',
        description: 'Send WhatsApp reminder when membership expires in 7 days',
        trigger: 'Membership expires in 7 days',
        action: 'Send WhatsApp message',
        template: 'renewal_reminder_7d',
        status: 'active',
        lastRun: '2 hours ago',
        runsToday: 12,
        successRate: 98,
    },
    {
        id: 2,
        name: 'Missed Class Follow-up',
        description: 'Send message after client misses a class without cancellation',
        trigger: 'Client marked absent',
        action: 'Send WhatsApp message',
        template: 'missed_class_followup',
        status: 'active',
        lastRun: '1 hour ago',
        runsToday: 5,
        successRate: 100,
    },
    {
        id: 3,
        name: 'Inactive Client Nudge',
        description: 'Reach out to clients who haven\'t attended in 14 days',
        trigger: 'No attendance for 14 days',
        action: 'Send WhatsApp message',
        template: 'inactive_nudge',
        status: 'active',
        lastRun: '6 hours ago',
        runsToday: 8,
        successRate: 95,
    },
    {
        id: 4,
        name: 'Class Reminder - 24h',
        description: 'Remind clients about their class 24 hours before',
        trigger: 'Class starts in 24 hours',
        action: 'Send WhatsApp message',
        template: 'class_reminder_24h',
        status: 'paused',
        lastRun: '2 days ago',
        runsToday: 0,
        successRate: 99,
    },
    {
        id: 5,
        name: 'Payment Overdue Alert',
        description: 'Notify when payment is overdue by 3 days',
        trigger: 'Payment overdue 3 days',
        action: 'Send WhatsApp + Email',
        template: 'payment_overdue',
        status: 'active',
        lastRun: '4 hours ago',
        runsToday: 3,
        successRate: 100,
    },
];

export const MOCK_PAYOUT_RULES = [
    {
        id: 1,
        instructor: 'Ananya Sharma',
        type: 'per-class',
        amount: 500,
        effectiveFrom: 'Jan 1, 2026',
    },
    {
        id: 2,
        instructor: 'Rahul Verma',
        type: 'per-class',
        amount: 450,
        effectiveFrom: 'Jan 1, 2026',
    },
    {
        id: 3,
        instructor: 'Priya Patel',
        type: 'monthly',
        amount: 15000,
        effectiveFrom: 'Dec 1, 2025',
    },
];

export const MOCK_PAYOUTS = [
    {
        id: 1,
        instructor: 'Ananya Sharma',
        period: 'December 2025',
        classes: 48,
        amount: 24000,
        status: 'paid',
        paidOn: '2026-01-01',
        date: '2025-12-01',
    },
    {
        id: 2,
        instructor: 'Rahul Verma',
        period: 'December 2025',
        classes: 32,
        amount: 14400,
        status: 'paid',
        paidOn: '2026-01-01',
        date: '2025-12-01',
    },
    {
        id: 3,
        instructor: 'Priya Patel',
        period: 'December 2025',
        classes: 20,
        amount: 15000,
        status: 'paid',
        paidOn: '2026-01-01',
        date: '2025-12-01',
    },
    {
        id: 4,
        instructor: 'Ananya Sharma',
        period: 'January 2026 (Partial)',
        classes: 4,
        amount: 2000,
        status: 'pending',
        paidOn: null,
        date: '2026-01-01',
    },
    {
        id: 5,
        instructor: 'Rahul Verma',
        period: 'January 2026 (Partial)',
        classes: 2,
        amount: 900,
        status: 'pending',
        paidOn: null,
        date: '2026-01-01',
    },
];

export const MOCK_PAYOUT_HISTORY = [
    { month: 'December 2025', total: 53400, instructors: 3, paidOn: 'Jan 1, 2026' },
    { month: 'November 2025', total: 48500, instructors: 3, paidOn: 'Dec 1, 2025' },
    { month: 'October 2025', total: 45000, instructors: 2, paidOn: 'Nov 1, 2025' },
];

export const MOCK_OWNER_STATS = {
    todaysClassCount: 8,
    expectedRevenue: 12500,
    activeInstructors: 4,
    pendingDues: 4500,
    pendingDuesCount: 3,
    weeklyRevenue: 85000,
    revenueGrowth: 18,
    projectedMonthlyRevenue: 385000,
    isPremium: true,
    retentionCohorts: [
        { month: '2025-07', total: 100, retention: [100, 95, 90, 88, 85, 82] },
        { month: '2025-08', total: 120, retention: [100, 92, 88, 85, 80] },
        { month: '2025-09', total: 150, retention: [100, 94, 90, 86] },
        { month: '2025-10', total: 180, retention: [100, 96, 92] },
        { month: '2025-11', total: 200, retention: [100, 98] },
        { month: '2025-12', total: 220, retention: [100] },
    ]
};

export const MOCK_TODAYS_CLASSES = [
    {
        id: 'c1',
        name: 'Morning Flow Yoga',
        startTime: new Date().toISOString().replace(/T.*$/, 'T06:00:00.000Z'),
        endTime: new Date().toISOString().replace(/T.*$/, 'T07:30:00.000Z'),
        instructor: { name: 'Ananya Sharma' },
        status: 'COMPLETED',
        capacity: 20,
        _count: { bookings: 18 }
    },
    {
        id: 'c2',
        name: 'Power Vinyasa',
        startTime: new Date().toISOString().replace(/T.*$/, 'T09:00:00.000Z'),
        endTime: new Date().toISOString().replace(/T.*$/, 'T10:30:00.000Z'),
        instructor: { name: 'Rahul Verma' },
        status: 'ONGOING',
        capacity: 15,
        _count: { bookings: 14 }
    },
    {
        id: 'c3',
        name: 'Prenatal Yoga',
        startTime: new Date().toISOString().replace(/T.*$/, 'T11:00:00.000Z'),
        endTime: new Date().toISOString().replace(/T.*$/, 'T12:00:00.000Z'),
        instructor: { name: 'Priya Patel' },
        status: 'SCHEDULED',
        capacity: 10,
        _count: { bookings: 8 }
    },
    {
        id: 'c4',
        name: 'Hatha Yoga',
        startTime: new Date().toISOString().replace(/T.*$/, 'T17:00:00.000Z'),
        endTime: new Date().toISOString().replace(/T.*$/, 'T18:30:00.000Z'),
        instructor: { name: 'Ananya Sharma' },
        status: 'SCHEDULED',
        capacity: 25,
        _count: { bookings: 22 }
    },
    {
        id: 'c5',
        name: 'Advanced Ashtanga',
        startTime: new Date().toISOString().replace(/T.*$/, 'T19:00:00.000Z'),
        endTime: new Date().toISOString().replace(/T.*$/, 'T20:30:00.000Z'),
        instructor: { name: 'Vikram Singh' },
        status: 'SCHEDULED',
        capacity: 12,
        _count: { bookings: 11 }
    }
];

export const MOCK_GROWTH_RECOMMENDATIONS = [
    {
        title: '7-Day AstraYoga Elite Trial',
        description: 'Unlock enterprise-grade features including advanced marketing automation and deep analytics.',
        type: 'UPSELL',
        priority: 'HIGH',
        actionLabel: 'Upgrade to Elite',
        actionLink: '/settings/billing'
    },
    {
        title: 'Run a Facebook Ad Campaign',
        description: 'Our AI suggests your Morning Flow classes are trending. Reach 5,000+ locals with a targeted campaign.',
        type: 'MARKETING',
        priority: 'MEDIUM',
        actionLabel: 'Launch Campaign',
        actionLink: '/growth'
    },
    {
        title: 'Complete Studio Profile',
        description: 'Add high-quality photos and instructor bios to increase booking conversion by up to 40%.',
        type: 'ONBOARDING',
        priority: 'LOW',
        actionLabel: 'Edit Profile',
        actionLink: '/settings/profile'
    }
];

export const MOCK_CHURN_RISK = [
    { id: 1, name: 'Riya Sharma', risk: 85, reason: 'No attendance in 21 days', lastClass: '2025-12-12', ltv: 45000 },
    { id: 2, name: 'Vikram Joshi', risk: 72, reason: 'Payment overdue + reduced attendance', lastClass: '2025-12-28', ltv: 32000 },
    { id: 3, name: 'Amit Kumar', risk: 68, reason: 'Attendance dropped 60% this month', lastClass: '2025-12-30', ltv: 28000 },
    { id: 4, name: 'Priya Menon', risk: 55, reason: 'Membership expires, no renewal signal', lastClass: '2026-01-01', ltv: 36000 },
];

export const MOCK_CAPACITY_SUGGESTIONS = [
    {
        id: 1,
        type: 'expand',
        title: 'Add another Morning Flow class',
        reason: '94% occupancy with 8-person waitlist',
        impact: 'Estimated ₹24,000/month additional revenue',
        confidence: 92,
    },
    {
        id: 2,
        type: 'optimize',
        title: 'Move Meditation from 4 PM to 6:30 PM',
        reason: 'Current 54% occupancy, evening slots have higher demand',
        impact: 'Expected 25% occupancy increase',
        confidence: 78,
    },
    {
        id: 3,
        type: 'reduce',
        title: 'Consider merging Thursday Restorative classes',
        reason: 'Two classes at 45% and 52% occupancy',
        impact: 'Reduce instructor costs by ₹8,000/month',
        confidence: 65,
    },
];

export const MOCK_REVENUE_FORECAST = {
    current: 245000,
    projected: 285000,
    growth: 16,
    factors: ['Seasonal uptick', 'New Year resolutions', 'Recent marketing campaign'],
};

export const MOCK_INSIGHTS_SUMMARY = {
    atRiskClients: 4,
    atRiskRevenue: 141000,
    optimizationOpportunities: 3,
    estimatedGain: 32000,
};

export const MOCK_COMMUNICATION_LOGS = [
    {
        id: 1,
        client: 'Arjun Reddy',
        phone: '9876500001',
        lastMessage: 'Your membership expires in 3 days. Renew now to continue your yoga journey!',
        type: 'renewal',
        status: 'delivered',
        timestamp: '2026-01-02 10:30 AM',
        direction: 'outbound',
    },
    {
        id: 2,
        client: 'Meera Singh',
        phone: '9876500002',
        lastMessage: 'Thank you for renewing! See you at Morning Flow tomorrow.',
        type: 'confirmation',
        status: 'delivered',
        timestamp: '2026-01-02 09:15 AM',
        direction: 'outbound',
    },
    {
        id: 3,
        client: 'Sanjay Kapoor',
        phone: '9876512345',
        lastMessage: 'Hi! Your trial class is scheduled for tomorrow at 6 AM. Looking forward to seeing you!',
        type: 'reminder',
        status: 'delivered',
        timestamp: '2026-01-01 06:00 PM',
        direction: 'outbound',
    },
    {
        id: 4,
        client: 'Neha Gupta',
        phone: '9876500008',
        lastMessage: 'We miss you! Come back and get 20% off your next membership.',
        type: 'win-back',
        status: 'read',
        timestamp: '2025-12-30 11:00 AM',
        direction: 'outbound',
    },
    {
        id: 5,
        client: 'Vikram Joshi',
        phone: '9876500003',
        lastMessage: 'Payment reminder: ₹4,500 is overdue. Please complete payment to avoid service interruption.',
        type: 'payment',
        status: 'delivered',
        timestamp: '2025-12-28 02:00 PM',
        direction: 'outbound',
    },
];

export const MOCK_CLIENT_INFO = {
    name: 'Neha Gupta',
    memberSince: 'Jan 2024',
    plan: 'Premium Monthly',
    validUntil: 'Jan 31, 2026',
    daysRemaining: 29,
    classesAttended: 48,
    classesThisMonth: 8,
};

export const MOCK_CLIENT_UPCOMING_CLASSES = [
    { id: 1, name: 'Morning Flow', date: 'Tomorrow', time: '6:00 AM', instructor: 'Priya Sharma', status: 'confirmed' },
    { id: 2, name: 'Power Yoga', date: 'Jan 4', time: '7:30 AM', instructor: 'Arjun Reddy', status: 'confirmed' },
    { id: 3, name: 'Meditation', date: 'Jan 5', time: '6:30 PM', instructor: 'Vikram Joshi', status: 'waitlist' },
];

export const MOCK_CLIENT_NOTIFICATIONS = [
    { id: 1, message: 'Your membership expires in 29 days. Renew now to get 10% off!', type: 'warning', action: '/portal/membership' },
    { id: 2, message: 'Morning Flow class confirmed for tomorrow at 6 AM.', type: 'success', action: null },
];

export const MOCK_CLIENT_BOOKED_CLASSES = [
    {
        id: 'b1',
        status: 'confirmed',
        waitlistPosition: 0,
        class: {
            id: 'c1',
            name: 'Morning Flow',
            startTime: new Date().toISOString().replace(/T.*$/, 'T06:00:00.000Z'),
            instructor: { name: 'Priya Sharma' }
        }
    },
    {
        id: 'b2',
        status: 'confirmed',
        waitlistPosition: 0,
        class: {
            id: 'c2',
            name: 'Power Yoga',
            startTime: new Date(Date.now() + 86400000).toISOString().replace(/T.*$/, 'T07:30:00.000Z'),
            instructor: { name: 'Arjun Reddy' }
        }
    },
    {
        id: 'b3',
        status: 'waitlist',
        waitlistPosition: 2,
        class: {
            id: 'c3',
            name: 'Meditation',
            startTime: new Date(Date.now() + 172800000).toISOString().replace(/T.*$/, 'T18:30:00.000Z'),
            instructor: { name: 'Vikram Joshi' }
        }
    },
    {
        id: 'b4',
        status: 'completed',
        waitlistPosition: 0,
        class: {
            id: 'c1-past',
            name: 'Morning Flow',
            startTime: new Date(Date.now() - 86400000).toISOString().replace(/T.*$/, 'T06:00:00.000Z'),
            instructor: { name: 'Priya Sharma' }
        }
    }
];

export const MOCK_CLIENT_MEMBERSHIP_PLANS = [
    {
        id: 'p1',
        name: 'Basic',
        price: 2500,
        period: 'month',
        features: ['8 classes/month', 'Standard booking', 'Access to all class types'],
        popular: false,
    },
    {
        id: 'p2',
        name: 'Premium Monthly',
        price: 4500,
        period: 'month',
        features: ['Unlimited classes', 'Priority booking', 'Free guest pass/month', 'Locker access'],
        popular: true,
    },
    {
        id: 'p3',
        name: 'Premium Quarterly',
        price: 12000,
        period: 'quarter',
        savings: 1500,
        features: ['Unlimited classes', 'Priority booking', 'Free guest pass/month', 'Locker access', '2 free workshops'],
        popular: false,
    },
];

export const MOCK_CLIENT_PAYMENT_HISTORY = [
    { id: 'pay1', date: '2026-01-01', amount: 4500, plan: 'Premium Monthly', status: 'paid' },
    { id: 'pay2', date: '2025-12-01', amount: 4500, plan: 'Premium Monthly', status: 'paid' },
    { id: 'pay3', date: '2025-11-01', amount: 4500, plan: 'Premium Monthly', status: 'paid' },
];

export const MOCK_CLIENT_ATTENDANCE = [
    {
        id: 'a1',
        date: new Date().toISOString().replace(/T.*$/, ''),
        status: 'present',
        class: { name: 'Morning Flow', startTime: new Date().toISOString().replace(/T.*$/, 'T06:00:00.000Z') }
    },
    {
        id: 'a2',
        date: new Date(Date.now() - 86400000).toISOString().replace(/T.*$/, ''),
        status: 'present',
        class: { name: 'Power Yoga', startTime: new Date(Date.now() - 86400000).toISOString().replace(/T.*$/, 'T17:30:00.000Z') }
    },
    {
        id: 'a3',
        date: new Date(Date.now() - 172800000).toISOString().replace(/T.*$/, ''),
        status: 'absent',
        class: { name: 'Meditation', startTime: new Date(Date.now() - 172800000).toISOString().replace(/T.*$/, 'T06:30:00.000Z') }
    },
    {
        id: 'a4',
        date: new Date(Date.now() - 259200000).toISOString().replace(/T.*$/, ''),
        status: 'present',
        class: { name: 'Hatha Yoga', startTime: new Date(Date.now() - 259200000).toISOString().replace(/T.*$/, 'T18:00:00.000Z') }
    },
    {
        id: 'a5',
        date: new Date(Date.now() - 345600000).toISOString().replace(/T.*$/, ''),
        status: 'present',
        class: { name: 'Morning Flow', startTime: new Date(Date.now() - 345600000).toISOString().replace(/T.*$/, 'T06:00:00.000Z') }
    }
];

export const MOCK_CLIENT_ATTENDANCE_STATS = {
    totalClasses: 48,
    attendedClasses: 42,
    attendanceRate: 87.5,
    streak: 3,
};
