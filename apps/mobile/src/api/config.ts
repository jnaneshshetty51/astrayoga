// API Configuration
// Change this to your actual backend URL

export const API_CONFIG = {
  // Base URL for the API
  // Development: Use your local backend or ngrok URL
  // Production: Use your production API URL
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3003/api',

  // Request timeout in milliseconds
  TIMEOUT: 30000,

  // API version
  VERSION: 'v1',

  // Endpoints
  ENDPOINTS: {
    // Auth
    AUTH: {
      LOGIN: '/auth/login',
      VERIFY_OTP: '/auth/verify-otp',
      REFRESH_TOKEN: '/auth/refresh',
      LOGOUT: '/auth/logout',
    },

    // User
    USER: {
      PROFILE: '/user/profile',
      UPDATE_PROFILE: '/user/profile',
      CHANGE_PHONE: '/user/change-phone',
      UPLOAD_IMAGE: '/user/upload-image',
    },

    // Classes
    CLASSES: {
      LIST: '/classes',
      DETAIL: (id: string) => `/classes/${id}`,
      BOOK: (id: string) => `/classes/${id}/book`,
      CANCEL: (id: string) => `/classes/${id}/cancel`,
      WAITLIST: (id: string) => `/classes/${id}/waitlist`,
    },

    // Bookings
    BOOKINGS: {
      LIST: '/bookings',
      DETAIL: (id: string) => `/bookings/${id}`,
      CANCEL: (id: string) => `/bookings/${id}/cancel`,
      UPCOMING: '/bookings/upcoming',
      PAST: '/bookings/past',
    },

    // Membership
    MEMBERSHIP: {
      CURRENT: '/membership',
      PLANS: '/membership/plans',
      RENEW: '/membership/renew',
      HISTORY: '/membership/history',
      VALIDATE_PROMO: '/membership/validate-promo',
    },

    // Payments
    PAYMENTS: {
      LIST: '/payments',
      DETAIL: (id: string) => `/payments/${id}`,
      INITIATE: '/payments/initiate',
      VERIFY: '/payments/verify',
    },

    // Attendance
    ATTENDANCE: {
      HISTORY: '/attendance',
      STATS: '/attendance/stats',
    },

    // Notifications
    NOTIFICATIONS: {
      LIST: '/notifications',
      MARK_READ: (id: string) => `/notifications/${id}/read`,
      MARK_ALL_READ: '/notifications/read-all',
      DELETE: (id: string) => `/notifications/${id}`,
    },

    // Instructor specific
    INSTRUCTOR: {
      SCHEDULE: '/instructor/schedule',
      TODAY: '/instructor/today',
      EARNINGS: '/instructor/earnings',
      MARK_ATTENDANCE: (classId: string) => `/instructor/classes/${classId}/attendance`,
      PAYOUT_HISTORY: '/instructor/payouts',
      CHECK_IN_QR: (bookingId: string) => `/instructor/check-in/${bookingId}`,
    },

    // QR Code Check-in (for students)
    QR_CHECK_IN: {
      CHECK_IN: '/check-in/qr',
    },

    // Feedback
    FEEDBACK: {
      SUBMIT: '/feedback',
    },

    // Support
    SUPPORT: {
      CREATE_TICKET: '/support/tickets',
      TICKETS: '/support/tickets',
    },

    // Account
    ACCOUNT: {
      DELETE: '/user/account/delete',
    },

    // Chat
    CHAT: {
      LIST: '/chat/conversations',
      MESSAGES: (chatId: string) => `/chat/${chatId}/messages`,
      SEND: '/chat/messages',
      START: '/chat/start',
    },

    // Refunds (Admin)
    REFUNDS: {
      LIST: '/admin/refunds',
      DETAIL: (id: string) => `/admin/refunds/${id}`,
      PROCESS: (id: string) => `/admin/refunds/${id}/process`,
    },

    // Organization Admin
    ORGANIZATION: {
      PROFILE: '/organization/profile',
      STATS: '/organization/stats',
      LOCATIONS: {
        LIST: '/organization/locations',
        DETAIL: (id: string) => `/organization/locations/${id}`,
        CREATE: '/organization/locations',
        UPDATE: (id: string) => `/organization/locations/${id}`,
        DELETE: (id: string) => `/organization/locations/${id}`,
      },
      CLASSES: {
        LIST: '/organization/classes',
        DETAIL: (id: string) => `/organization/classes/${id}`,
        CREATE: '/organization/classes',
        UPDATE: (id: string) => `/organization/classes/${id}`,
        DELETE: (id: string) => `/organization/classes/${id}`,
      },
      CLIENTS: {
        LIST: '/organization/clients',
        DETAIL: (id: string) => `/organization/clients/${id}`,
      },
      INSTRUCTORS: {
        LIST: '/organization/instructors',
        DETAIL: (id: string) => `/organization/instructors/${id}`,
        CREATE: '/organization/instructors',
        UPDATE: (id: string) => `/organization/instructors/${id}`,
      },
    },

    // Location Manager
    LOCATION: {
      PROFILE: '/location/profile',
      STATS: '/location/stats',
      CLASSES: {
        LIST: '/location/classes',
        DETAIL: (id: string) => `/location/classes/${id}`,
        CREATE: '/location/classes',
        UPDATE: (id: string) => `/location/classes/${id}`,
        DELETE: (id: string) => `/location/classes/${id}`,
      },
      CLIENTS: {
        LIST: '/location/clients',
        DETAIL: (id: string) => `/location/clients/${id}`,
      },
      STAFF: {
        LIST: '/location/staff',
        ASSIGN: '/location/staff/assign',
        REMOVE: (id: string) => `/location/staff/${id}/remove`,
      },
      SETTINGS: {
        GET: '/location/settings',
        UPDATE: '/location/settings',
      },
    },

    // Finance
    FINANCE: {
      STATS: '/finance/stats',
      TRANSACTIONS: '/finance/transactions',
      REPORTS: '/finance/reports',
      RECONCILIATION: {
        SYNC: '/finance/reconciliation/sync',
        LOGS: '/finance/reconciliation/logs',
      },
      INVOICES: {
        LIST: '/finance/invoices',
        DETAIL: (id: string) => `/finance/invoices/${id}`,
        GENERATE: '/finance/invoices/generate',
      },
    },

    // Super Admin
    SUPER_ADMIN: {
      PLATFORM_STATS: '/super-admin/platform/stats',
      PLATFORM_HEALTH: '/super-admin/platform/health',
      ORGANIZATIONS: {
        LIST: '/super-admin/organizations',
        DETAIL: (id: string) => `/super-admin/organizations/${id}`,
        CREATE: '/super-admin/organizations',
        UPDATE: (id: string) => `/super-admin/organizations/${id}`,
        DELETE: (id: string) => `/super-admin/organizations/${id}`,
      },
      PLATFORM_SETTINGS: {
        GET: '/super-admin/platform/settings',
        UPDATE: '/super-admin/platform/settings',
      },
    },
  },
};

