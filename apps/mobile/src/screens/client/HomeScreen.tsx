import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import { AnimatedRefreshControl } from '../../components/ui/AnimatedRefreshControl';
import { useAuth } from '../../contexts/AuthContext';
import {
  Bell,
  Calendar,
  Clock,
  ChevronRight,
  MapPin,
  Sparkles,
  Trophy,
} from 'lucide-react-native';
import { useUpcomingBookings, useAttendanceStats, useNotifications } from '../../hooks';
import { Booking } from '../../api';
import { useNavigateToRootStack, useNavigateToClientTab } from '../../navigation/hooks';
import { useScreenTracking } from '../../hooks';

export function HomeScreen() {
  const navigate = useNavigateToRootStack();
  const navigateToTab = useNavigateToClientTab();
  const { user } = useAuth();

  // Fetch data using API hooks
  const {
    data: upcomingBookings,
    isLoading: loadingBookings,
    refetch: refetchBookings,
    isRefetching: isRefetchingBookings,
  } = useUpcomingBookings();

  const {
    data: attendanceStats,
    isLoading: loadingStats,
    refetch: refetchStats,
  } = useAttendanceStats();

  const { data: notifications } = useNotifications();

  // Count unread notifications
  const unreadCount = useMemo(
    () => notifications?.filter((n) => !n.read).length ?? 0,
    [notifications]
  );

  const isLoading = loadingBookings || loadingStats;
  const isRefreshing = isRefetchingBookings;

  const onRefresh = () => {
    refetchBookings();
    refetchStats();
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Format date for display
  const formatClassDate = (dateString: string): string => {
    const classDate = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (classDate.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (classDate.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    return classDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Format time for display
  const formatTime = (time: string): string => {
    if (time.includes(':')) {
      const [hours, minutes] = time.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    return time;
  };

  const renderUpcomingClass = (booking: Booking) => {
    const classItem = booking.class;
    const spotsLeft = classItem.capacity - classItem.booked;

    return (
      <Card
        key={booking.id}
        variant="outlined"
        style={styles.classCard}
        onPress={() => navigate.toClassDetail(classItem.id)}
      >
        <View style={styles.classDateBadge}>
          <Text style={styles.classDateText}>{formatClassDate(classItem.date)}</Text>
        </View>
        <View style={styles.classContent}>
          <View style={styles.classMain}>
            <Text style={styles.className}>{classItem.name}</Text>
            <Text style={styles.classInstructor}>with {classItem.instructor.name}</Text>
            <View style={styles.classDetails}>
              <View style={styles.classDetail}>
                <Clock size={14} color={colors.text.muted} />
                <Text style={styles.classDetailText}>
                  {formatTime(classItem.time)} · {classItem.duration} min
                </Text>
              </View>
              <View style={styles.classDetail}>
                <MapPin size={14} color={colors.text.muted} />
                <Text style={styles.classDetailText}>{classItem.room}</Text>
              </View>
            </View>
          </View>
          <View style={styles.classAction}>
            <Badge
              label={booking.status === 'waitlist' ? `Waitlist #${booking.waitlistPosition}` : `${spotsLeft} spots`}
              variant={booking.status === 'waitlist' ? 'warning' : spotsLeft <= 3 ? 'warning' : 'sage'}
              size="sm"
            />
            <ChevronRight size={20} color={colors.text.muted} />
          </View>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <AnimatedRefreshControl
            refreshing={isRefreshing}
            onRefresh={onRefresh}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.name?.split(' ')[0] || 'Yogi'}</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => navigate.toNotifications()}
          >
            <Bell size={24} color={colors.text.primary} />
            {unreadCount > 0 && <View style={styles.notificationDot} />}
          </TouchableOpacity>
        </View>

        {/* Membership Status Card */}
        <Card variant="elevated" style={styles.membershipCard}>
          <View style={styles.membershipGradient}>
            <View style={styles.membershipHeader}>
              <View>
                <Text style={styles.membershipLabel}>Current Plan</Text>
                <Text style={styles.membershipType}>
                  {user?.membershipType || 'Trial'}
                </Text>
              </View>
              <Badge
                label="Active"
                variant="success"
                size="sm"
              />
            </View>
            <View style={styles.membershipFooter}>
              <Text style={styles.expiryText}>
                Expires: {user?.membershipExpiry || 'N/A'}
              </Text>
              <TouchableOpacity onPress={() => navigate.toMembershipRenewal()}>
                <Text style={styles.renewLink}>Renew →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Card>

        {/* Quick Stats */}
        {isLoading ? (
          <View style={styles.statsLoading}>
            <ActivityIndicator size="small" color={colors.sage[500]} />
          </View>
        ) : (
          <View style={styles.statsRow}>
            <Card style={styles.statCard} padding="md">
              <View style={styles.statIconContainer}>
                <Calendar size={18} color={colors.sage[600]} />
              </View>
              <Text style={styles.statValue}>{attendanceStats?.attended || 0}</Text>
              <Text style={styles.statLabel}>This Month</Text>
            </Card>
            <Card style={styles.statCard} padding="md">
              <View style={[styles.statIconContainer, styles.streakIcon]}>
                <Sparkles size={18} color={colors.terracotta[500]} />
              </View>
              <Text style={styles.statValue}>{attendanceStats?.currentStreak || 0} 🔥</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </Card>
            <Card style={styles.statCard} padding="md">
              <View style={[styles.statIconContainer, styles.totalIcon]}>
                <Trophy size={18} color={colors.warning.main} />
              </View>
              <Text style={styles.statValue}>{attendanceStats?.totalClasses || 0}</Text>
              <Text style={styles.statLabel}>Total Classes</Text>
            </Card>
          </View>
        )}

        {/* Upcoming Classes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Classes</Text>
          <TouchableOpacity onPress={() => navigateToTab.toSchedule()}>
            <Text style={styles.seeAllLink}>See all</Text>
          </TouchableOpacity>
        </View>

        {loadingBookings ? (
          <View style={styles.classesLoading}>
            <ActivityIndicator size="small" color={colors.sage[500]} />
          </View>
        ) : upcomingBookings && upcomingBookings.length > 0 ? (
          upcomingBookings.slice(0, 3).map(renderUpcomingClass)
        ) : (
          <Card variant="outlined" style={styles.emptyCard}>
            <Text style={styles.emptyText}>No upcoming classes</Text>
            <Button
              title="Book a Class"
              variant="primary"
              size="sm"
              onPress={() => navigateToTab.toBook()}
            />
          </Card>
        )}

        {/* Quick Book CTA */}
        <Card style={styles.quickBookCard} variant="elevated">
          <Text style={styles.quickBookTitle}>Ready to practice?</Text>
          <Text style={styles.quickBookSubtitle}>
            Book your next class and keep the momentum going!
          </Text>
          <Button
            title="Browse Classes"
            variant="primary"
            size="md"
            onPress={() => navigation.navigate('ClientMain' as never, { screen: 'Book' } as never)}
          />
        </Card>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  headerLeft: {},
  greeting: {
    ...typography.body,
    color: colors.text.muted,
  },
  userName: {
    ...typography.h3,
    color: colors.text.primary,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.terracotta[500],
    borderWidth: 2,
    borderColor: colors.background.secondary,
  },
  membershipCard: {
    marginBottom: spacing.lg,
    overflow: 'hidden',
    padding: 0,
  },
  membershipGradient: {
    backgroundColor: colors.sage[500],
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
  },
  membershipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  membershipLabel: {
    ...typography.labelSm,
    color: colors.sage[100],
    marginBottom: spacing.xs,
  },
  membershipType: {
    ...typography.h4,
    color: colors.text.inverse,
  },
  membershipFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expiryText: {
    ...typography.bodySm,
    color: colors.sage[100],
  },
  renewLink: {
    ...typography.bodySm,
    color: colors.text.inverse,
    fontWeight: '600',
  },
  statsLoading: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  streakIcon: {
    backgroundColor: colors.terracotta[100],
  },
  totalIcon: {
    backgroundColor: colors.warning.light,
  },
  statValue: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  seeAllLink: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  classesLoading: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  classCard: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  classDateBadge: {
    backgroundColor: colors.sage[50],
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
  },
  classDateText: {
    ...typography.labelSm,
    color: colors.sage[700],
  },
  classContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  classMain: {
    flex: 1,
  },
  className: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  classInstructor: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  classDetails: {
    gap: spacing.xs,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  classDetailText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  classAction: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  emptyText: {
    ...typography.body,
    color: colors.text.muted,
  },
  quickBookCard: {
    marginTop: spacing.lg,
    backgroundColor: colors.cream,
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  quickBookTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  quickBookSubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
});
