// API Configuration
// Change this to your actual backend URL

export const API_CONFIG = {
  // Base URL for the API
  // Development: Use your local backend or ngrok URL
  // Production: Use your production API URL
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003/api',
  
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
    
    // Admin endpoints
    ADMIN: {
      CLASSES: {
        LIST: '/admin/classes',
        CREATE: '/admin/classes',
        UPDATE: (id: string) => `/admin/classes/${id}`,
        DELETE: (id: string) => `/admin/classes/${id}`,
      },
      CLIENTS: {
        LIST: '/admin/clients',
        CREATE: '/admin/clients',
        UPDATE: (id: string) => `/admin/clients/${id}`,
        DELETE: (id: string) => `/admin/clients/${id}`,
      },
      INSTRUCTORS: {
        LIST: '/admin/instructors',
        CREATE: '/admin/instructors',
        UPDATE: (id: string) => `/admin/instructors/${id}`,
        DELETE: (id: string) => `/admin/instructors/${id}`,
      },
      LEADS: {
        LIST: '/admin/leads',
        CREATE: '/admin/leads',
        UPDATE: (id: string) => `/admin/leads/${id}`,
        DELETE: (id: string) => `/admin/leads/${id}`,
      },
    },
    
    // Super Admin endpoints
    SUPER_ADMIN: {
      ORGANIZATIONS: {
        LIST: '/super-admin/organizations',
        DETAIL: (id: string) => `/super-admin/organizations/${id}`,
        UPDATE: (id: string) => `/super-admin/organizations/${id}`,
        DELETE: (id: string) => `/super-admin/organizations/${id}`,
      },
      PLATFORM: {
        STATS: '/super-admin/platform/stats',
        HEALTH: '/super-admin/platform/health',
        SETTINGS: '/super-admin/platform/settings',
      },
      PAYMENTS: {
        LIST: '/super-admin/payments',
      },
      SUBSCRIPTIONS: {
        LIST: '/super-admin/subscriptions',
      },
      AUDIT_LOGS: {
        LIST: '/super-admin/audit-logs',
      },
    },
  },
};

