// API Services Export

export { default as AuthService, RealAuthService } from './auth';
export { default as ClassesService } from './classes';
export { default as BookingsService } from './bookings';
export { default as MembershipService } from './membership';
export { default as UserService } from './user';
export { default as NotificationsService } from './notifications';
export { default as InstructorService } from './instructor';
export { default as FeedbackService } from './feedback';
export { default as SupportService } from './support';
export { default as ChatService } from './chat';
export { default as RefundsService } from './refunds';
export { default as PaymentService } from './payment';
export { default as PromoCodeService } from './promoCode';
export { default as OrganizationService } from './organization';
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
export { default as LocationService } from './location';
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
export { default as SuperAdminService } from './super-admin';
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

