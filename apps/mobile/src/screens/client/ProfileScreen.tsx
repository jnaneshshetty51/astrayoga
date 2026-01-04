import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Avatar, Button } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigateToRootStack } from '../../navigation/hooks';
import {
  User,
  Bell,
  History,
  FileText,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  Mail,
  Phone,
  Shield,
  Edit3,
} from 'lucide-react-native';

const MENU_ITEMS = [
  {
    id: 'notifications',
    icon: Bell,
    label: 'Notifications',
    screen: 'Notifications',
  },
  {
    id: 'attendance',
    icon: History,
    label: 'Attendance History',
    screen: 'AttendanceHistory',
  },
  {
    id: 'payments',
    icon: FileText,
    label: 'Payment History',
    screen: 'PaymentHistory',
  },
  {
    id: 'help',
    icon: HelpCircle,
    label: 'Help & Support',
    screen: 'HelpSupport',
  },
  {
    id: 'settings',
    icon: Settings,
    label: 'Settings',
    screen: 'Settings',
  },
];

export function ProfileScreen() {
  const navigate = useNavigateToRootStack();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => logout(),
        },
      ]
    );
  };

  const handleMenuPress = (screen: string | null) => {
    if (!screen) return;

    switch (screen) {
      case 'Notifications':
        navigate.toNotifications();
        break;
      case 'AttendanceHistory':
        navigate.toAttendanceHistory();
        break;
      case 'PaymentHistory':
        navigate.toPaymentHistory();
        break;
      case 'HelpSupport':
        navigate.toHelpSupport();
        break;
      case 'Settings':
        navigate.toSettings();
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
        </View>

        {/* Profile Card */}
        <Card variant="elevated" style={styles.profileCard}>
          <View style={styles.profileMain}>
            <Avatar name={user?.name} size="xl" />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{user?.name || 'User'}</Text>
              <Text style={styles.profileRole}>
                {user?.role === 'INSTRUCTOR' || user?.role === 'instructor' ? 'Instructor' :
                  (user?.role === 'SUPER_ADMIN' || user?.role === 'super_admin') ? 'Super Admin' :
                    (user?.role === 'ORG_ADMIN' || user?.role === 'org_admin') ? 'Org Admin' :
                      (user?.role === 'LOCATION_MANAGER' || user?.role === 'location_manager') ? 'Manager' :
                        (user?.role === 'FINANCE' || user?.role === 'finance') ? 'Finance' : 'Member'}
              </Text>
            </View>
          </View>

          <View style={styles.profileDetails}>
            <View style={styles.profileDetail}>
              <Mail size={16} color={colors.text.muted} />
              <Text style={styles.profileDetailText}>
                {user?.email || 'email@example.com'}
              </Text>
            </View>
            <View style={styles.profileDetail}>
              <Phone size={16} color={colors.text.muted} />
              <Text style={styles.profileDetailText}>
                +91 {user?.phone || '9876543210'}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editProfileButton}
            onPress={() => navigate.toEditProfile()}
          >
            <Edit3 size={16} color={colors.sage[600]} />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </Card>

        {/* Menu Items */}
        <Card variant="outlined" style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index < MENU_ITEMS.length - 1 && styles.menuItemBorder,
              ]}
              onPress={() => handleMenuPress(item.screen)}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuItemIcon}>
                  <item.icon size={20} color={colors.sage[600]} />
                </View>
                <Text style={styles.menuItemLabel}>{item.label}</Text>
              </View>
              <ChevronRight size={20} color={colors.text.muted} />
            </TouchableOpacity>
          ))}
        </Card>

        {/* Privacy Section */}
        <Card variant="outlined" style={styles.menuCard}>
          <TouchableOpacity style={[styles.menuItem, styles.menuItemBorder]}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuItemIcon}>
                <Shield size={20} color={colors.sage[600]} />
              </View>
              <Text style={styles.menuItemLabel}>Privacy Policy</Text>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <View style={styles.menuItemIcon}>
                <FileText size={20} color={colors.sage[600]} />
              </View>
              <Text style={styles.menuItemLabel}>Terms of Service</Text>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </TouchableOpacity>
        </Card>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={colors.error.main} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.version}>AstraYoga v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
  },
  profileCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  profileMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  profileInfo: {
    marginLeft: spacing.lg,
  },
  profileName: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  profileRole: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  profileDetails: {
    marginBottom: spacing.lg,
  },
  profileDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  profileDetailText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  editProfileText: {
    ...typography.button,
    color: colors.sage[600],
  },
  menuCard: {
    marginBottom: spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.sage[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  menuItemLabel: {
    ...typography.body,
    color: colors.text.primary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    marginTop: spacing.md,
  },
  logoutText: {
    ...typography.button,
    color: colors.error.main,
  },
  version: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
