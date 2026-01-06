import { NavigatorScreenParams } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
  Onboarding: undefined;
  Welcome: undefined;
  Signup: undefined;
  Login: undefined;
  OtpVerify: {
    phone: string;
    email?: string;
  };
  TrialIntro: undefined;
  TrialPlanSelection: undefined;
  MandateAuthorization: {
    plan: {
      id: string;
      name: string;
      price: number;
      interval: 'month';
    };
    isUpgrade?: boolean;
  };
  TrialStarted: undefined;
  SubscriptionManagement: undefined;
  SubscriptionSuccess: {
    plan: {
      id: string;
      name: string;
      price: number;
      interval: 'month';
    };
    isUpgrade?: boolean;
  };
  CommissionWithdrawal: undefined;
  AddonsMarketplace: undefined;
};

// Client Tab Navigator
export type ClientTabParamList = {
  Home: undefined;
  Schedule: undefined;
  Book: undefined;
  Waitlist: undefined;
  Membership: undefined;
  Profile: undefined;
};

// Instructor Tab Navigator
export type InstructorTabParamList = {
  Today: undefined;
  Schedule: undefined;
  Students: undefined;
  Classes: undefined;
  Earnings: undefined;
  Profile: undefined;
};

// Organization Admin Tab Navigator
export type OrganizationAdminTabParamList = {
  Dashboard: undefined;
  Locations: undefined;
  Classes: undefined;
  Bookings: undefined;
  Analytics: undefined;
  Clients: undefined;
  Instructors: undefined;
  Profile: undefined;
  Automation: undefined;
};

// Location Manager Tab Navigator
export type LocationManagerTabParamList = {
  Dashboard: undefined;
  Classes: undefined;
  Clients: undefined;
  Analytics: undefined;
  Staff: undefined;
  Settings: undefined;
  Profile: undefined;
};

// Finance Tab Navigator
export type FinanceTabParamList = {
  Dashboard: undefined;
  Transactions: undefined;
  Reports: undefined;
  Reconciliation: undefined;
  Invoices: undefined;
  Profile: undefined;
};

// Super Admin Tab Navigator
export type SuperAdminTabParamList = {
  Dashboard: undefined;
  Organizations: undefined;
  Settings: undefined;
  Profile: undefined;
};

// Root Stack (contains both auth and main flows)
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  ClientMain: NavigatorScreenParams<ClientTabParamList>;
  InstructorMain: NavigatorScreenParams<InstructorTabParamList>;
  OrganizationAdminMain: NavigatorScreenParams<OrganizationAdminTabParamList>;
  LocationManagerMain: NavigatorScreenParams<LocationManagerTabParamList>;
  FinanceMain: NavigatorScreenParams<FinanceTabParamList>;
  SuperAdminMain: NavigatorScreenParams<SuperAdminTabParamList>;
  ClassDetail: { classId: string };
  BookingConfirmation: { classId: string; bookingId: string };
  AttendanceHistory: undefined;
  PaymentHistory: undefined;
  MembershipRenewal: undefined;
  MembershipComparison: undefined;
  Settings: undefined;
  Notifications: undefined;
  NotificationSettings: undefined;
  EditProfile: undefined;
  HelpSupport: undefined;
  Feedback: { classId?: string };
  LiveChat: { chatId?: string };
  RefundManagement: undefined;
  UserDetail: { userId: string; role: string };
  BookingDetail: { bookingId: string };
  QRScanner: { classId?: string; onScanComplete?: (data: string) => void } | undefined;
  Automation: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList { }
  }
}
