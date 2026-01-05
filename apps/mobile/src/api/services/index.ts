// API Services Export

export { default as AuthService, MockAuthService, RealAuthService } from './auth';
export { default as ClassesService, MockClassesService } from './classes';
export { default as BookingsService, MockBookingsService } from './bookings';
export { default as MembershipService, MockMembershipService } from './membership';
export { default as UserService, MockUserService } from './user';
export { default as NotificationsService, MockNotificationsService } from './notifications';
export { default as InstructorService, MockInstructorService } from './instructor';
export { default as FeedbackService, MockFeedbackService } from './feedback';
export { default as SupportService, MockSupportService } from './support';
export { default as ChatService, MockChatService } from './chat';
export { default as RefundsService, MockRefundsService } from './refunds';
export { default as PaymentService, MockPaymentService } from './payment';
export { default as PromoCodeService, MockPromoCodeService } from './promoCode';
export { default as OrganizationService, MockOrganizationService } from './organization';
export type {
  OrganizationStats,
  Location,
  OrganizationClass,
  OrganizationClient,
  OrganizationInstructor,
  GetLocationsParams,
  GetClassesParams,
  GetClientsParams,
  GetInstructorsParams,
} from './organization';
export { default as LocationService, MockLocationService } from './location';
export type {
  AdminLocationStats,
  AdminLocationSettings,
  LocationClass,
  LocationClient,
  LocationStaff,
  GetLocationClassesParams,
  GetLocationClientsParams,
  GetLocationStaffParams,
  AssignStaffRequest,
} from './location';
export { default as SuperAdminService, MockSuperAdminService } from './super-admin';
export type {
  PlatformStats,
  PlatformHealth,
  PlatformSettings,
  SuperAdminOrganization,
  GetOrganizationsParams,
} from './super-admin';
export { QRCheckInService } from './qrCheckIn';
export type { QRCheckInRequest, QRCheckInResponse } from './qrCheckIn';
export { default as AdminService } from './admin';
export { default as FinanceService } from './finance';

