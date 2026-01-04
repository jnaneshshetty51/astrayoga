import { useNavigation, useRoute, NavigationProp, RouteProp } from '@react-navigation/native';
import {
  RootStackParamList,
  ClientTabParamList,
  InstructorTabParamList,
  AuthStackParamList,
} from './types';
import { NavigatorScreenParams } from '@react-navigation/native';

// Root Navigation Hook
export function useRootNavigation() {
  return useNavigation<NavigationProp<RootStackParamList>>();
}

// Auth Navigation Hook
export function useAuthNavigation() {
  return useNavigation<NavigationProp<AuthStackParamList>>();
}

// Client Tab Navigation Hook
export function useClientNavigation() {
  return useNavigation<NavigationProp<ClientTabParamList>>();
}

// Instructor Tab Navigation Hook
export function useInstructorNavigation() {
  return useNavigation<NavigationProp<InstructorTabParamList>>();
}

// Root Route Hook
export function useRootRoute<T extends keyof RootStackParamList>(routeName: T) {
  return useRoute<RouteProp<RootStackParamList, T>>();
}

// Helper to navigate to root stack screens
export function useNavigateToRootStack() {
  const navigation = useRootNavigation();

  return {
    toClassDetail: (classId: string) => {
      navigation.navigate('ClassDetail', { classId });
    },
    toBookingConfirmation: (classId: string, bookingId: string) => {
      navigation.navigate('BookingConfirmation', { classId, bookingId });
    },
    toAttendanceHistory: () => {
      navigation.navigate('AttendanceHistory');
    },
    toPaymentHistory: () => {
      navigation.navigate('PaymentHistory');
    },
    toMembershipRenewal: () => {
      navigation.navigate('MembershipRenewal');
    },
    toMembershipComparison: () => {
      navigation.navigate('MembershipComparison');
    },
    toSettings: () => {
      navigation.navigate('Settings');
    },
    toNotifications: () => {
      navigation.navigate('Notifications');
    },
    toNotificationSettings: () => {
      navigation.navigate('NotificationSettings');
    },
    toEditProfile: () => {
      navigation.navigate('EditProfile');
    },
    toHelpSupport: () => {
      navigation.navigate('HelpSupport');
    },
    toFeedback: (classId?: string) => {
      navigation.navigate('Feedback', { classId });
    },
    toLiveChat: (chatId?: string) => {
      navigation.navigate('LiveChat', { chatId });
    },
    toRefundManagement: () => {
      navigation.navigate('RefundManagement');
    },
    toQRScanner: (params?: { classId?: string; onScanComplete?: (data: string) => void }) => {
      navigation.navigate('QRScanner', params);
    },
  };
}

// Helper to navigate within client tabs
export function useNavigateToClientTab() {
  const navigation = useRootNavigation();

  return {
    toHome: () => {
      navigation.navigate('ClientMain', { screen: 'Home' });
    },
    toSchedule: () => {
      navigation.navigate('ClientMain', { screen: 'Schedule' });
    },
    toBook: () => {
      navigation.navigate('ClientMain', { screen: 'Book' });
    },
    toMembership: () => {
      navigation.navigate('ClientMain', { screen: 'Membership' });
    },
    toProfile: () => {
      navigation.navigate('ClientMain', { screen: 'Profile' });
    },
  };
}

// Helper to navigate within instructor tabs
export function useNavigateToInstructorTab() {
  const navigation = useRootNavigation();

  return {
    toToday: () => {
      navigation.navigate('InstructorMain', { screen: 'Today' });
    },
    toSchedule: () => {
      navigation.navigate('InstructorMain', { screen: 'Schedule' });
    },
    toEarnings: () => {
      navigation.navigate('InstructorMain', { screen: 'Earnings' });
    },
    toProfile: () => {
      navigation.navigate('InstructorMain', { screen: 'Profile' });
    },
  };
}

