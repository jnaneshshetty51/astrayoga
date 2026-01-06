import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigationContainerRef } from '@react-navigation/native';
import { useAuth } from '../contexts/AuthContext';
import { RootStackParamList } from './types';
import { useAnalyticsUserSetup } from '../hooks';
import { AuthNavigator } from './AuthNavigator';
import { ClientTabNavigator } from './ClientTabNavigator';
import { InstructorTabNavigator } from './InstructorTabNavigator';
import { OrganizationAdminTabNavigator } from './OrganizationAdminTabNavigator';
import { LocationManagerTabNavigator } from './LocationManagerTabNavigator';
import { FinanceTabNavigator } from './FinanceTabNavigator';
import { SuperAdminTabNavigator } from './SuperAdminTabNavigator';
import { ClassDetailScreen } from '../screens/shared/ClassDetailScreen';
import { BookingConfirmationScreen } from '../screens/shared/BookingConfirmationScreen';
import { QRScannerScreen } from '../screens/shared/QRScannerScreen';
import { SettingsScreen } from '../screens/shared/SettingsScreen';
import { AttendanceHistoryScreen } from '../screens/shared/AttendanceHistoryScreen';
import { PaymentHistoryScreen } from '../screens/shared/PaymentHistoryScreen';
import { MembershipRenewalScreen } from '../screens/shared/MembershipRenewalScreen';
import { MembershipComparisonScreen } from '../screens/client/MembershipComparisonScreen';
import { NotificationsScreen } from '../screens/shared/NotificationsScreen';
import { NotificationSettingsScreen } from '../screens/shared/NotificationSettingsScreen';
import { EditProfileScreen } from '../screens/shared/EditProfileScreen';
import { HelpSupportScreen } from '../screens/shared/HelpSupportScreen';
import { FeedbackScreen } from '../screens/shared/FeedbackScreen';
import { LiveChatScreen } from '../screens/shared/LiveChatScreen';
import { RefundManagementScreen } from '../screens/admin/RefundManagementScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { isAuthenticated, user, isLoading } = useAuth();
  const navigationRef = useNavigationContainerRef<RootStackParamList>();

  // Setup analytics user tracking
  useAnalyticsUserSetup();

  // Handle auth state changes - reset navigation stack on logout
  useEffect(() => {
    if (!isLoading && navigationRef.isReady()) {
      if (!isAuthenticated) {
        // User logged out - reset to auth stack
        navigationRef.reset({
          index: 0,
          routes: [{ name: 'Auth' }],
        });
      } else if (isAuthenticated && user) {
        // User logged in - navigate to appropriate main screen based on role and subscription status
        let mainScreen: 'ClientMain' | 'InstructorMain' | 'OrganizationAdminMain' | 'LocationManagerMain' | 'FinanceMain' | 'SuperAdminMain' = 'ClientMain';

        const role = user.role.toUpperCase();
        const subscriptionStatus = user.subscriptionStatus;

        // First determine base screen by role
        switch (role) {
          case 'INSTRUCTOR':
            mainScreen = 'InstructorMain';
            break;
          case 'LOCATION_MANAGER':
            mainScreen = 'LocationManagerMain';
            break;
          case 'FINANCE':
            mainScreen = 'FinanceMain';
            break;
          case 'SUPER_ADMIN':
            mainScreen = 'SuperAdminMain';
            break;
          case 'ORG_ADMIN':
            // For org admins, check subscription status for different experiences
            switch (subscriptionStatus) {
              case 'FREE':
                mainScreen = 'OrganizationAdminMain'; // Free dashboard with trial banner
                break;
              case 'TRIAL_ACTIVE':
                mainScreen = 'OrganizationAdminMain'; // Trial dashboard with countdown
                break;
              case 'ACTIVE_PAID':
                mainScreen = 'OrganizationAdminMain'; // Paid dashboard (no banner)
                break;
              case 'PAST_DUE':
                mainScreen = 'OrganizationAdminMain'; // Restricted dashboard with payment CTA
                break;
              case 'CANCELLED':
                mainScreen = 'OrganizationAdminMain'; // Restricted dashboard with reactivation CTA
                break;
              default:
                mainScreen = 'OrganizationAdminMain';
                break;
            }
            break;
          case 'CLIENT':
          default:
            mainScreen = 'ClientMain';
            break;
        }

        const currentRoute = navigationRef.getCurrentRoute();
        const isAuthRoute = currentRoute?.name === 'Login' || currentRoute?.name === 'OtpVerify';

        // Only reset if we're on auth screen
        if (isAuthRoute) {
          navigationRef.reset({
            index: 0,
            routes: [{ name: mainScreen }],
          });
        }
      }
    }
  }, [isAuthenticated, user, isLoading, navigationRef]);

  // Show nothing while checking auth state
  if (isLoading) {
    return null;
  }

  const commonScreenOptions = {
    headerStyle: {
      backgroundColor: colors.background.primary,
    },
    headerTintColor: colors.text.primary,
    headerTitleStyle: {
      fontWeight: '600' as const,
    },
    headerShadowVisible: false,
    animation: 'slide_from_right' as const,
    animationDuration: 300,
    animationTypeForReplace: 'push' as const,
    presentation: 'card' as const,
  };

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background.primary },
        ...commonScreenOptions,
      }}
    >
      {!isAuthenticated ? (
        <Stack.Screen
          name="Auth"
          component={AuthNavigator}
          options={{ gestureEnabled: false }}
        />
      ) : (user?.role?.toUpperCase() === 'INSTRUCTOR') ? (
        <>
          <Stack.Screen
            name="InstructorMain"
            component={InstructorTabNavigator}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="ClassDetail"
            component={ClassDetailScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="QRScanner"
            component={QRScannerScreen}
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              headerShown: true,
              title: 'Settings',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              headerShown: true,
              title: 'Edit Profile',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{
              headerShown: true,
              title: 'Help & Support',
              presentation: 'card',
            }}
          />
        </>
      ) : (user?.role?.toUpperCase() === 'LOCATION_MANAGER') ? (
        <>
          <Stack.Screen
            name="LocationManagerMain"
            component={LocationManagerTabNavigator}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="ClassDetail"
            component={ClassDetailScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              headerShown: true,
              title: 'Settings',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              headerShown: true,
              title: 'Edit Profile',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{
              headerShown: true,
              title: 'Help & Support',
              presentation: 'card',
            }}
          />
        </>
      ) : (user?.role?.toUpperCase() === 'FINANCE') ? (
        <>
          <Stack.Screen
            name="FinanceMain"
            component={FinanceTabNavigator}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              headerShown: true,
              title: 'Settings',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              headerShown: true,
              title: 'Edit Profile',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{
              headerShown: true,
              title: 'Help & Support',
              presentation: 'card',
            }}
          />
        </>
      ) : (user?.role?.toUpperCase() === 'SUPER_ADMIN') ? (
        <>
          <Stack.Screen
            name="SuperAdminMain"
            component={SuperAdminTabNavigator}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              headerShown: true,
              title: 'Settings',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              headerShown: true,
              title: 'Edit Profile',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{
              headerShown: true,
              title: 'Help & Support',
              presentation: 'card',
            }}
          />
        </>
      ) : (user?.role?.toUpperCase() === 'ORG_ADMIN') ? (
        <>
          <Stack.Screen
            name="OrganizationAdminMain"
            component={OrganizationAdminTabNavigator}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="ClassDetail"
            component={ClassDetailScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              headerShown: true,
              title: 'Settings',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              headerShown: true,
              title: 'Edit Profile',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{
              headerShown: true,
              title: 'Help & Support',
              presentation: 'card',
            }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="ClientMain"
            component={ClientTabNavigator}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="ClassDetail"
            component={ClassDetailScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="QRScanner"
            component={QRScannerScreen}
            options={{
              headerShown: false,
              presentation: 'modal',
            }}
          />
          <Stack.Screen
            name="BookingConfirmation"
            component={BookingConfirmationScreen}
            options={{
              headerShown: false,
              presentation: 'modal',
              gestureEnabled: false,
            }}
          />
          <Stack.Screen
            name="AttendanceHistory"
            component={AttendanceHistoryScreen}
            options={{
              headerShown: true,
              title: 'Attendance History',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="PaymentHistory"
            component={PaymentHistoryScreen}
            options={{
              headerShown: true,
              title: 'Payment History',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="MembershipRenewal"
            component={MembershipRenewalScreen}
            options={{
              headerShown: true,
              title: 'Renew Membership',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="MembershipComparison"
            component={MembershipComparisonScreen}
            options={{
              headerShown: true,
              title: 'Compare Plans',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{
              headerShown: true,
              title: 'Settings',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="NotificationSettings"
            component={NotificationSettingsScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="EditProfile"
            component={EditProfileScreen}
            options={{
              headerShown: true,
              title: 'Edit Profile',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
            options={{
              headerShown: true,
              title: 'Help & Support',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="Feedback"
            component={FeedbackScreen}
            options={{
              headerShown: true,
              title: 'Rate Your Class',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="LiveChat"
            component={LiveChatScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="RefundManagement"
            component={RefundManagementScreen}
            options={{
              headerShown: false,
              presentation: 'card',
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
