// API Configuration
// Change this to your actual backend URL
// 
// Architecture:
// Mobile App → Backend API → PostgreSQL / MinIO
// 
// The mobile app connects to the same backend API as the web app.
// The backend handles all database and storage access.

export const API_CONFIG = {
  // Base URL for the API (without /api suffix)
  // Development: http://localhost:3003
  // Production: https://api.astrayoga.in
  // Set via EXPO_PUBLIC_API_URL environment variable
  BASE_URL: (process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3003').replace(/\/api\/?$/, ''),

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
      SEND_OTP: '/api/auth/send-otp',
      VERIFY_OTP: '/api/auth/verify-otp',
      REFRESH_TOKEN: '/api/auth/refresh',
      LOGOUT: '/api/auth/logout',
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

    // Organization Admin
    ORGANIZATION: {
      PROFILE: '/api/organization/profile',
      STATS: '/api/organization/stats',
      LOCATIONS: {
        LIST: '/api/organization/locations',
        DETAIL: (id: string) => `/api/organization/locations/${id}`,
        CREATE: '/api/organization/locations',
        UPDATE: (id: string) => `/api/organization/locations/${id}`,
        DELETE: (id: string) => `/api/organization/locations/${id}`,
      },
      CLASSES: {
        LIST: '/api/organization/classes',
        DETAIL: (id: string) => `/api/organization/classes/${id}`,
        CREATE: '/api/organization/classes',
        UPDATE: (id: string) => `/api/organization/classes/${id}`,
        DELETE: (id: string) => `/api/organization/classes/${id}`,
      },
      CLIENTS: {
        LIST: '/api/organization/clients',
        DETAIL: (id: string) => `/api/organization/clients/${id}`,
      },
      INSTRUCTORS: {
        LIST: '/api/organization/instructors',
        DETAIL: (id: string) => `/api/organization/instructors/${id}`,
        CREATE: '/api/organization/instructors',
        UPDATE: (id: string) => `/api/organization/instructors/${id}`,
      },
    },

    // Location Manager
    LOCATION: {
      PROFILE: '/api/location/profile',
      STATS: '/api/location/stats',
      CLASSES: {
        LIST: '/api/location/classes',
        DETAIL: (id: string) => `/api/location/classes/${id}`,
        CREATE: '/api/location/classes',
        UPDATE: (id: string) => `/api/location/classes/${id}`,
        DELETE: (id: string) => `/api/location/classes/${id}`,
      },
      CLIENTS: {
        LIST: '/api/location/clients',
        DETAIL: (id: string) => `/api/location/clients/${id}`,
      },
      STAFF: {
        LIST: '/api/location/staff',
        ASSIGN: '/api/location/staff/assign',
        REMOVE: (id: string) => `/api/location/staff/${id}/remove`,
      },
      SETTINGS: {
        GET: '/api/location/settings',
        UPDATE: '/api/location/settings',
      },
    },

    // Finance
    FINANCE: {
      STATS: '/api/finance/stats',
      TRANSACTIONS: '/api/finance/transactions',
      REPORTS: '/api/finance/reports',
      RECONCILIATION: {
        SYNC: '/api/finance/reconciliation/sync',
        LOGS: '/api/finance/reconciliation/logs',
      },
      INVOICES: {
        LIST: '/api/finance/invoices',
        DETAIL: (id: string) => `/api/finance/invoices/${id}`,
        GENERATE: '/api/finance/invoices/generate',
      },
    },

    // Super Admin
    SUPER_ADMIN: {
      PLATFORM_STATS: '/api/super-admin/platform/stats',
      PLATFORM_HEALTH: '/api/super-admin/platform/health',
      ORGANIZATIONS: {
        LIST: '/api/super-admin/organizations',
        DETAIL: (id: string) => `/api/super-admin/organizations/${id}`,
        CREATE: '/api/super-admin/organizations',
        UPDATE: (id: string) => `/api/super-admin/organizations/${id}`,
        DELETE: (id: string) => `/api/super-admin/organizations/${id}`,
      },
      PLATFORM_SETTINGS: {
        GET: '/api/super-admin/platform/settings',
        UPDATE: '/api/super-admin/platform/settings',
      },
    },
  },
};

