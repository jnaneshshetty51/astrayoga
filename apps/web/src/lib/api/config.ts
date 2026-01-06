// API Configuration
// Change this to your actual backend URL

export const API_CONFIG = {
  // Base URL for the API
  // Development: Use your local backend or ngrok URL
  // Production: Use your production API URL (without /api suffix)
  // Examples:
  //   Development: http://localhost:3003
  //   Production: https://api.astrayoga.in
  BASE_URL: (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003').replace(/\/api\/?$/, ''),

  // Request timeout in milliseconds
  TIMEOUT: 30000,

  // API version
  VERSION: 'v1',

  // Endpoints
  ENDPOINTS: {
    // Auth
    AUTH: {
      LOGIN: '/api/auth/login',
      SIGNUP: '/api/auth/signup',
      VERIFY_OTP: '/api/auth/verify-otp',
      REFRESH_TOKEN: '/api/auth/refresh',
      LOGOUT: '/api/auth/logout',
      START_TRIAL: '/api/auth/start-trial',
    },

    // User
    USER: {
      PROFILE: '/api/user/profile',
      UPDATE_PROFILE: '/api/user/profile',
      CHANGE_PHONE: '/api/user/change-phone',
      UPLOAD_IMAGE: '/api/user/upload-image',
    },

    // Classes
    CLASSES: {
      LIST: '/api/classes',
      DETAIL: (id: string) => `/api/classes/${id}`,
      BOOK: (id: string) => `/api/classes/${id}/book`,
      CANCEL: (id: string) => `/api/classes/${id}/cancel`,
      WAITLIST: (id: string) => `/api/classes/${id}/waitlist`,
    },

    // Bookings
    BOOKINGS: {
      LIST: '/api/bookings',
      DETAIL: (id: string) => `/api/bookings/${id}`,
      CANCEL: (id: string) => `/api/bookings/${id}/cancel`,
      UPCOMING: '/api/bookings/upcoming',
      PAST: '/api/bookings/past',
    },

    // Membership
    MEMBERSHIP: {
      CURRENT: '/api/membership',
      PLANS: '/api/membership/plans',
      RENEW: '/api/membership/renew',
      HISTORY: '/api/membership/history',
      VALIDATE_PROMO: '/api/membership/validate-promo',
    },

    // Payments
    PAYMENTS: {
      LIST: '/api/payments',
      DETAIL: (id: string) => `/api/payments/${id}`,
      INITIATE: '/api/payments/initiate',
      VERIFY: '/api/payments/verify',
    },

    // Attendance
    ATTENDANCE: {
      HISTORY: '/api/attendance',
      STATS: '/api/attendance/stats',
    },

    // Notifications
    NOTIFICATIONS: {
      LIST: '/api/notifications',
      MARK_READ: (id: string) => `/api/notifications/${id}/read`,
      MARK_ALL_READ: '/api/notifications/read-all',
      DELETE: (id: string) => `/api/notifications/${id}`,
    },

    // Instructor specific
    INSTRUCTOR: {
      DASHBOARD_STATS: '/api/instructors/dashboard-stats',
      SCHEDULE: '/api/instructor/schedule',
      TODAY: '/api/instructor/today',
      EARNINGS: '/api/instructor/earnings',
      MARK_ATTENDANCE: (classId: string) => `/api/instructor/classes/${classId}/attendance`,
      PAYOUT_HISTORY: '/api/instructor/payouts',
      CHECK_IN_QR: (bookingId: string) => `/api/instructor/check-in/${bookingId}`,
    },

    // QR Code Check-in (for students)
    QR_CHECK_IN: {
      CHECK_IN: '/api/check-in/qr',
    },

    // Feedback
    FEEDBACK: {
      SUBMIT: '/api/feedback',
    },

    // Support
    SUPPORT: {
      CREATE_TICKET: '/api/support/tickets',
      TICKETS: '/api/support/tickets',
    },

    // Account
    ACCOUNT: {
      DELETE: '/api/user/account/delete',
    },

    // Chat
    CHAT: {
      LIST: '/api/chat/conversations',
      MESSAGES: (chatId: string) => `/api/chat/${chatId}/messages`,
      SEND: '/api/chat/messages',
      START: '/api/chat/start',
    },

    // Refunds (Admin)
    REFUNDS: {
      LIST: '/api/admin/refunds',
      DETAIL: (id: string) => `/api/admin/refunds/${id}`,
      PROCESS: (id: string) => `/api/admin/refunds/${id}/process`,
    },

    // Admin endpoints
    ADMIN: {
      CLASSES: {
        LIST: '/api/admin/classes',
        CREATE: '/api/admin/classes',
        UPDATE: (id: string) => `/api/admin/classes/${id}`,
        DELETE: (id: string) => `/api/admin/classes/${id}`,
      },
      CLIENTS: {
        LIST: '/api/admin/clients',
        CREATE: '/api/admin/clients',
        UPDATE: (id: string) => `/api/admin/clients/${id}`,
        DELETE: (id: string) => `/api/admin/clients/${id}`,
      },
      INSTRUCTORS: {
        LIST: '/api/admin/instructors',
        CREATE: '/api/admin/instructors',
        UPDATE: (id: string) => `/api/admin/instructors/${id}`,
        DELETE: (id: string) => `/api/admin/instructors/${id}`,
      },
      LEADS: {
        LIST: '/api/admin/leads',
        CREATE: '/api/admin/leads',
        UPDATE: (id: string) => `/api/admin/leads/${id}`,
        DELETE: (id: string) => `/api/admin/leads/${id}`,
      },
    },

    // Super Admin endpoints
    SUPER_ADMIN: {
      ORGANIZATIONS: {
        LIST: '/api/super-admin/organizations',
        DETAIL: (id: string) => `/api/super-admin/organizations/${id}`,
        UPDATE: (id: string) => `/api/super-admin/organizations/${id}`,
        DELETE: (id: string) => `/api/super-admin/organizations/${id}`,
      },
      PLATFORM: {
        STATS: '/api/super-admin/platform/stats',
        HEALTH: '/api/super-admin/platform/health',
        SETTINGS: '/api/super-admin/platform/settings',
      },
      PAYMENTS: {
        LIST: '/api/super-admin/payments',
      },
      SUBSCRIPTIONS: {
        LIST: '/api/super-admin/subscriptions',
      },
      AUDIT_LOGS: {
        LIST: '/api/super-admin/audit-logs',
      },
    },

    // Organization (for regular admins)
    ORGANIZATION: {
      PROFILE: '/api/organization/profile',
      STATS: '/api/organization/stats',
      DASHBOARD_STATS: '/api/organization/dashboard-stats',
      LOCATIONS: '/api/organization/locations',
    },

    // Revenue Hub
    REVENUE: {
      STATS: '/api/revenue/stats',
      HISTORY: '/api/revenue/history',
      WITHDRAW: '/api/revenue/withdraw',
    },

    // Affiliate Store
    STORE: {
      PRODUCTS: '/api/store/products',
      PROCESS_SALE: '/api/store/process-sale',
    },

    // Growth Hub
    GROWTH: {
      SERVICES: '/api/growth/services',
      PURCHASE: '/api/growth/purchase',
      RECOMMENDATIONS: '/api/growth/recommendations',
    },
  },
};

