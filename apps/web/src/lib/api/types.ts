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
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
}

export interface SignupResponse {
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
}



// ============= USER =============

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'client' | 'instructor' | 'org_admin' | 'location_manager' | 'finance' | 'owner' | 'super_admin';
  profileImage?: string;
  membershipType?: string;
  membershipExpiry?: string;
  locationId?: string;
  locationName?: string;
  organizationId?: string;
  subscriptionStatus?: 'FREE' | 'TRIAL_ACTIVE' | 'ACTIVE_PAID' | 'PAST_DUE' | 'CANCELLED';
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
  type?: string;
  description?: string | null;
  instructorId: string;
  instructor?: Partial<Instructor>;
  locationId: string;
  location?: { id: string; name: string };
  startTime: string;
  endTime: string;
  capacity: number;
  price: number;
  status: 'SCHEDULED' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  imageUrl?: string | null;
  // Legacy/UI specific fields
  duration?: number;
  level?: string;
  room?: string;
  booked?: number;
  waitlistCount?: number;
  _count?: {
    bookings: number;
  };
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
  classes?: number; // For class packs
  unlimited: boolean;
}

// ============= PAYMENTS =============

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  transactionId?: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: string;
  membershipId?: string;
}

export interface InitiatePaymentRequest {
  amount: number;
  membershipPlanId?: string;
  membershipId?: string;
  promoCode?: string;
}

export interface InitiatePaymentResponse {
  orderId: string;
  amount: number;
  currency: string;
  key: string; // Razorpay key
}

export interface VerifyPaymentRequest {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

// ============= ATTENDANCE =============

export interface Attendance {
  id: string;
  userId: string;
  classId: string;
  class: ClassType;
  date: string;
  status: 'present' | 'absent' | 'late';
  checkedInAt?: string;
}

export interface AttendanceStats {
  totalClasses: number;
  attendedClasses: number;
  attendanceRate: number;
  streak: number;
}

// ============= NOTIFICATIONS =============

export interface Notification {
  id: string;
  userId: string;
  type: 'booking_confirmed' | 'class_reminder' | 'membership_expiring' | 'payment_received' | 'general';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  actionUrl?: string;
  metadata?: Record<string, any>;
}

// ============= CLIENT SPECIFIC =============

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  membership?: Membership;
  totalClasses: number;
  joinedDate: string;
  status: 'active' | 'inactive' | 'expired';
}

// ============= LEAD MANAGEMENT =============

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  source: string;
  status: 'new' | 'contacted' | 'interested' | 'converted' | 'lost';
  interest?: string;
  notes?: string;
  createdAt: string;
  convertedAt?: string;
}

// ============= CHAT =============

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  message: string;
  createdAt: string;
}

export interface Chat {
  id: string;
  userId: string;
  userName: string;
  lastMessage?: ChatMessage;
  unreadCount: number;
  updatedAt: string;
}

export interface SendMessageRequest {
  chatId?: string;
  message: string;
  recipientId?: string;
}

export interface SendMessageResponse {
  message: ChatMessage;
  chat: Chat;
}

// ============= REFUNDS =============

export interface RefundRequest {
  id: string;
  bookingId: string;
  paymentId: string;
  amount: number;
  reason: string;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  requestedAt: string;
  processedAt?: string;
  processedBy?: string;
}

export interface ProcessRefundRequest {
  action: 'approve' | 'reject';
  notes?: string;
  rejectionReason?: string;
}

export interface ProcessRefundResponse {
  refund: RefundRequest;
  message: string;
}

// ============= REVENUE & GROWTH =============

export interface RevenueStats {
  totalRevenue: number;
  subscriptionRevenue: number;
  storeCommissions: number;
  availableBalance: number;
  withdrawalCount: number;
  subscriptionStatus: string;
}

export interface RevenueTransaction {
  id: string;
  source: string;
  type: 'SUBSCRIPTION' | 'AFFILIATE';
  amount: number;
  date: string;
  status: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  description?: string;
  category: string;
  price: string | number;
  commission: number;
  imageUrl?: string;
  isActive?: boolean;
}

export interface MarketingService {
  id: string;
  name: string;
  description: string;
  price: string | number;
  type: string;
}

export interface GrowthRecommendation {
  id: string;
  title: string;
  description: string;
  type: 'UPSELL' | 'MARKETING' | 'STORE' | 'ONBOARDING';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  actionLink: string;
  actionLabel: string;
}

