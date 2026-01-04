import { LinkingOptions } from '@react-navigation/native';
import { RootStackParamList } from './types';

/**
 * Deep linking configuration for React Navigation
 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [
    'astrayoga://',
    'https://astrayoga.com',
    'http://astrayoga.com',
  ],
  config: {
    screens: {
      Auth: {
        screens: {
          Login: 'login',
          OtpVerify: 'verify-otp',
        },
      },
      ClientMain: {
        screens: {
          Home: 'home',
          Schedule: 'schedule',
          Book: 'book',
          Membership: 'membership',
          Profile: 'profile',
        },
      },
      InstructorMain: {
        screens: {
          Today: 'today',
          Schedule: 'schedule',
          Earnings: 'earnings',
          Profile: 'profile',
        },
      },
      ClassDetail: 'class/:classId',
      BookingConfirmation: {
        path: 'booking/:bookingId',
        parse: {
          bookingId: (bookingId: string) => bookingId,
          classId: (classId: string) => classId,
        },
      },
      Settings: 'settings',
      Notifications: 'notifications',
      EditProfile: 'profile/edit',
      HelpSupport: 'help',
      Feedback: 'feedback',
      PaymentHistory: 'payments',
      AttendanceHistory: 'attendance',
      MembershipRenewal: 'membership/renew',
      QRScanner: 'qr-scanner',
    },
  },
};

