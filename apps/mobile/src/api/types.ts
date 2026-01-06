// API Response Types

// Generic API response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============= AUTH =============

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface VerifyOtpRequest {
  phone: string;
  otp: string;
}

export interface VerifyOtpResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface SignupRequest {
  fullName: string;
  studioName: string;
  email: string;
  phone: string;
  password: string;
}

export interface SignupResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// ============= USER =============

export type UserRole =
  | 'CLIENT'
  | 'INSTRUCTOR'
  | 'ORG_ADMIN'
  | 'LOCATION_MANAGER'
  | 'FINANCE'
  | 'SUPER_ADMIN';

export type SubscriptionStatus =
  | 'FREE'
  | 'TRIAL_ACTIVE'
  | 'ACTIVE_PAID'
  | 'PAST_DUE'
  | 'CANCELLED';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  profileImage?: string | null;
  membershipType?: string;
  membershipExpiry?: string;
  organizationId?: string;
  locationId?: string;
  subscriptionStatus?: SubscriptionStatus;
  trialEndAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  name?: string;
  email?: string;
  profileImage?: string | null;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  healthInfo?: string;
}

// ============= CLASSES =============

export interface ClassType {
  id: string;
  name: string;
  type: string;
  description: string;
  instructor: Instructor;
  startTime: string;
  endTime: string;
  date?: string;
  time?: string;
  duration?: number; // minutes
  room: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  capacity: number;
  booked: number;
  waitlistCount: number;
  amenities: string[];
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  imageUrl?: string;
  location?: string;
}

export interface ClassListParams {
  date?: string;
  type?: string;
  level?: string;
  instructorId?: string;
  page?: number;
  pageSize?: number;
}

// ============= INSTRUCTORS =============

export interface Instructor {
  id: string;
  name: string;
  email: string;
  phone: string;
  profileImage?: string;
  bio?: string;
  specializations: string[];
  rating: number;
  totalStudents: number;
  yearsExperience: number;
}

// ============= BOOKINGS =============

export interface Booking {
  id: string;
  classId: string;
  class: ClassType;
  userId: string;
  status: 'confirmed' | 'waitlist' | 'cancelled' | 'completed' | 'no_show';
  waitlistPosition?: number;
  bookedAt: string;
  cancelledAt?: string;
  attended?: boolean;
}

export interface BookClassRequest {
  classId: string;
}

export interface BookClassResponse {
  booking: Booking;
  message: string;
}

// ============= MEMBERSHIP =============

export interface Membership {
  id: string;
  userId: string;
  planId: string;
  plan: MembershipPlan;
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // days
  durationLabel: string; // 'month', '3 months', 'year'
  features: string[];
  popular: boolean;
  savings?: string;
}

export interface RenewMembershipRequest {
  planId: string;
  paymentMethodId: string;
  promoCode?: string;
}

export interface RenewMembershipResponse {
  membership: Membership;
  paymentId: string;
  amount: number;
}

// ============= PROMO CODES =============

export interface ValidatePromoCodeRequest {
  code: string;
  planId?: string; // Optional: validate for specific plan
  amount?: number; // Optional: validate for specific amount
}

export interface PromoCodeDiscount {
  type: 'percentage' | 'fixed';
  value: number; // percentage (0-100) or fixed amount
  maxDiscount?: number; // Maximum discount amount for percentage discounts
}

export interface ValidatePromoCodeResponse {
  valid: boolean;
  code: string;
  discount?: PromoCodeDiscount;
  message?: string;
  description?: string;
  minAmount?: number; // Minimum purchase amount required
  expiresAt?: string; // Expiry date of promo code
}

// ============= PAYMENTS =============

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  type: 'membership' | 'class' | 'dropin';
  description: string;
  paymentMethod: string;
  transactionId?: string;
  createdAt: string;
  completedAt?: string;
}

export interface InitiatePaymentRequest {
  amount: number;
  type: 'membership' | 'class' | 'dropin';
  referenceId: string; // planId or classId
  paymentMethod: 'upi' | 'card' | 'netbanking';
}

export interface InitiatePaymentResponse {
  paymentId: string;
  orderId: string;
  amount: number;
  currency: string;
  // Razorpay specific
  razorpayOrderId?: string;
  razorpayKeyId?: string;
}

// ============= REFUNDS =============

export interface RefundRequest {
  id: string;
  paymentId: string;
  payment: Payment;
  userId: string;
  userName: string;
  userEmail: string;
  requestedAmount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processing' | 'completed' | 'failed';
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
  rejectionReason?: string;
  refundId?: string;
  notes?: string;
}

export interface ProcessRefundRequest {
  refundRequestId: string;
  action: 'approve' | 'reject';
  amount?: number; // Partial refund amount (optional, defaults to full)
  notes?: string;
  rejectionReason?: string;
}

export interface ProcessRefundResponse {
  success: boolean;
  refund: RefundRequest;
  message: string;
}

export interface GetRefundRequestsParams {
  status?: RefundRequest['status'];
  paymentId?: string;
  userId?: string;
  page?: number;
  pageSize?: number;
}

// ============= ATTENDANCE =============

export interface AttendanceRecord {
  id: string;
  classId: string;
  class: ClassType;
  userId: string;
  status: 'present' | 'absent' | 'late';
  markedAt: string;
  markedBy: string;
}

export interface AttendanceStats {
  totalClasses: number;
  attended: number;
  missed: number;
  attendanceRate: number;
  currentStreak: number;
  longestStreak: number;
}

// ============= NOTIFICATIONS =============

export interface Notification {
  id: string;
  userId: string;
  type: 'reminder' | 'booking' | 'payment' | 'promotion' | 'alert' | 'waitlist';
  title: string;
  message: string;
  data?: Record<string, unknown>;
  read: boolean;
  createdAt: string;
}

// ============= INSTRUCTOR SPECIFIC =============

export interface InstructorClass {
  id: string;
  name: string;
  type: string;
  startTime: string;
  endTime: string;
  date?: string;
  time?: string;
  duration?: number;
  room: string;
  status: 'scheduled' | 'in_progress' | 'completed';
  totalStudents: number;
  checkedIn: number;
  students: StudentAttendance[];
}

export interface StudentAttendance {
  id: string;
  name: string;
  profileImage?: string;
  status: 'pending' | 'present' | 'absent' | 'late';
}

export interface MarkAttendanceRequest {
  classId: string;
  attendance: {
    studentId: string;
    status: 'present' | 'absent' | 'late';
  }[];
}

export interface InstructorEarnings {
  currentMonth: number;
  previousMonth: number;
  pendingPayout: number;
  nextPayoutDate: string;
  classBreakdown: {
    className: string;
    count: number;
    rate: number;
    total: number;
  }[];
}

export interface PayoutRecord {
  id: string;
  amount: number;
  classCount: number;
  period: string;
  status: 'pending' | 'processing' | 'completed';
  paidAt?: string;
}

// ============= FEEDBACK =============

export interface SubmitFeedbackRequest {
  classId: string;
  rating: number;
  tags: string[];
  wouldRecommend: boolean;
  comment?: string;
  images?: string[]; // Array of image URLs
}

export interface SubmitFeedbackResponse {
  success: boolean;
  message: string;
}

// ============= SUPPORT =============

export interface CreateSupportTicketRequest {
  subject: string;
  message: string;
  category?: 'technical' | 'billing' | 'general' | 'feedback';
  priority?: 'low' | 'medium' | 'high';
}

export interface SupportTicket {
  id: string;
  subject: string;
  message: string;
  category: string;
  priority: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface CreateSupportTicketResponse {
  success: boolean;
  ticket: SupportTicket;
  message: string;
}

// ============= ACCOUNT =============

export interface DeleteAccountRequest {
  password?: string; // Optional if phone-based auth
  reason?: string;
}

export interface DeleteAccountResponse {
  success: boolean;
  message: string;
}

// ============= CHAT =============

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  senderRole: 'user' | 'support';
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Chat {
  id: string;
  userId: string;
  status: 'open' | 'closed' | 'waiting';
  lastMessage?: ChatMessage;
  lastMessageAt?: string;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface SendMessageRequest {
  chatId?: string; // If starting new chat, omit this
  message: string;
}

export interface SendMessageResponse {
  success: boolean;
  message: ChatMessage;
  chatId: string;
}

export interface GetMessagesResponse {
  messages: ChatMessage[];
  chatId: string;
  hasMore: boolean;
  nextCursor?: string;
}

// ============= LOCATION =============

export interface LocationStats {
  activeStudents: number;
  classesToday: number;
  occupancyRate: number;
  weeklyRevenue: number;
  revenueStatus: 'up' | 'down' | 'stable';
  attendanceTrend: 'up' | 'down' | 'stable';
}

export interface LocationSettings {
  autoMarkAttendance: boolean;
  allowWaitlist: boolean;
  waitlistCapacity: number;
  bookingWindowDays: number;
  cancellationWindowHours: number;
}

export interface LocationProfile {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  description?: string;
  amenities: string[];
  images: string[];
  capacity: number;
  isActive: boolean;
  settings: LocationSettings;
}

