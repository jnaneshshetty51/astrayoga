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
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Avatar, Badge } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import {
  Star,
  TrendingUp,
  Users,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Calendar,
  Award,
  Edit3,
} from 'lucide-react-native';

// Mock data
const INSTRUCTOR_STATS = {
  rating: 4.9,
  totalStudents: 156,
  classesThisMonth: 22,
  yearsExperience: 3,
};

const SPECIALIZATIONS = ['Vinyasa', 'Hatha', 'Restorative', 'Power Yoga'];

const MENU_ITEMS = [
  { id: 'notifications', icon: Bell, label: 'Notifications', screen: 'Notifications' },
  { id: 'settings', icon: Settings, label: 'Settings', screen: 'Settings' },
  { id: 'help', icon: HelpCircle, label: 'Help & Support', screen: 'HelpSupport' },
];

export function InstructorProfileScreen() {
  const navigation = useNavigation();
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

  const handleMenuPress = (screen: string) => {
    navigation.navigate(screen as never);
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
              <Text style={styles.profileName}>{user?.name || 'Instructor'}</Text>
              <View style={styles.ratingRow}>
                <Star size={16} color={colors.warning.main} fill={colors.warning.main} />
                <Text style={styles.ratingText}>{INSTRUCTOR_STATS.rating}</Text>
                <Text style={styles.ratingCount}>({INSTRUCTOR_STATS.totalStudents} students)</Text>
              </View>
              <Badge label="Active Instructor" variant="sage" />
            </View>
          </View>

          <View style={styles.specializationsSection}>
            <Text style={styles.specializationsLabel}>Specializations</Text>
            <View style={styles.specializationsList}>
              {SPECIALIZATIONS.map((spec) => (
                <View key={spec} style={styles.specializationBadge}>
                  <Text style={styles.specializationText}>{spec}</Text>
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={styles.editProfileButton}
            onPress={() => navigation.navigate('EditProfile' as never)}
          >
            <Edit3 size={16} color={colors.sage[600]} />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </Card>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard} padding="md">
            <Star size={20} color={colors.warning.main} />
            <Text style={styles.statValue}>{INSTRUCTOR_STATS.rating}</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </Card>
          <Card style={styles.statCard} padding="md">
            <Users size={20} color={colors.sage[600]} />
            <Text style={styles.statValue}>{INSTRUCTOR_STATS.totalStudents}</Text>
            <Text style={styles.statLabel}>Students</Text>
          </Card>
          <Card style={styles.statCard} padding="md">
            <Calendar size={20} color={colors.info.main} />
            <Text style={styles.statValue}>{INSTRUCTOR_STATS.classesThisMonth}</Text>
            <Text style={styles.statLabel}>This Month</Text>
          </Card>
          <Card style={styles.statCard} padding="md">
            <Award size={20} color={colors.terracotta[500]} />
            <Text style={styles.statValue}>{INSTRUCTOR_STATS.yearsExperience}</Text>
            <Text style={styles.statLabel}>Years</Text>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Performance</Text>
        </View>

        <Card variant="outlined" style={styles.performanceCard}>
          <View style={styles.performanceRow}>
            <View style={styles.performanceItem}>
              <View style={styles.performanceIconContainer}>
                <TrendingUp size={20} color={colors.success.main} />
              </View>
              <View>
                <Text style={styles.performanceValue}>98%</Text>
                <Text style={styles.performanceLabel}>Reliability</Text>
              </View>
            </View>
            <View style={styles.performanceItem}>
              <View style={styles.performanceIconContainer}>
                <Users size={20} color={colors.info.main} />
              </View>
              <View>
                <Text style={styles.performanceValue}>92%</Text>
                <Text style={styles.performanceLabel}>Class Fill Rate</Text>
              </View>
            </View>
          </View>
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

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={colors.error.main} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.version}>AstraYoga Instructor v1.0.0</Text>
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
    flex: 1,
  },
  profileName: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  ratingText: {
    ...typography.h5,
    color: colors.text.primary,
  },
  ratingCount: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  specializationsSection: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    paddingTop: spacing.lg,
  },
  specializationsLabel: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  specializationsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  specializationBadge: {
    backgroundColor: colors.sage[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  specializationText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '500',
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    marginTop: spacing.lg,
  },
  editProfileText: {
    ...typography.button,
    color: colors.sage[600],
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    width: '47%',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statValue: {
    ...typography.h4,
    color: colors.text.primary,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  performanceCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  performanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  performanceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  performanceIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.sand[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  performanceValue: {
    ...typography.h5,
    color: colors.text.primary,
  },
  performanceLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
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
