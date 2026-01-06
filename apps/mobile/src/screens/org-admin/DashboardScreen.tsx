import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import {
  Building2,
  MapPin,
  Calendar,
  Users,
  Activity,
  Loader2,
  ClipboardList,
  IndianRupee,
  ChevronRight,
  TrendingUp,
} from 'lucide-react-native';
import { useAuth } from '../../contexts/AuthContext';
import { useOrganizationStats } from '../../hooks';
import { TrialBanner, RestrictedDashboard } from '../../components';

export function OrgAdminDashboardScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = React.useState(false);

  // Check subscription status for restricted access
  const subscriptionStatus = user?.subscriptionStatus;
  const isRestricted = subscriptionStatus === 'PAST_DUE' || subscriptionStatus === 'CANCELLED';

  // Show restricted dashboard for payment issues
  if (isRestricted) {
    const restrictionType = subscriptionStatus === 'PAST_DUE' ? 'payment_failed' : 'subscription_cancelled';
    return <RestrictedDashboard restrictionType={restrictionType} />;
  }

  // Fetch organization stats
  const { data: statsData, isLoading, refetch } = useOrganizationStats();

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  // Use real data from API or fallback to mock
  const stats = statsData || {
    totalLocations: 0,
    totalClasses: 0,
    totalClients: 0,
    totalInstructors: 0,
    monthlyRevenue: 0,
    activeMemberships: 0,
    todayClasses: 0,
    pendingBookings: 0,
  };

  const statCards = [
    {
      id: 'locations',
      label: 'Locations',
      value: stats.totalLocations.toString(),
      icon: MapPin,
      color: colors.sage[500],
    },
    {
      id: 'classes',
      label: 'Classes',
      value: stats.totalClasses.toString(),
      icon: Calendar,
      color: colors.sage[600],
    },
    {
      id: 'clients',
      label: 'Clients',
      value: stats.totalClients.toString(),
      icon: Users,
      color: colors.sage[400],
    },
    {
      id: 'instructors',
      label: 'Instructors',
      value: stats.totalInstructors.toString(),
      icon: Building2,
      color: colors.sage[700],
    },
  ];

  const revenueCard = {
    id: 'revenue',
    label: 'Monthly Revenue',
    value: `₹${stats.monthlyRevenue.toLocaleString()}`,
    change: '+12.5%',
    trend: 'up' as const,
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <Text style={styles.headerSubtitle}>
            {user?.organizationId ? 'Organization Overview' : 'Welcome back'}
          </Text>
        </View>

        {/* Trial Banner for Free Users */}
        <TrialBanner />

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.id} style={styles.statCard}>
                <View style={styles.statCardContent}>
                  <View style={[styles.iconContainer, { backgroundColor: `${stat.color}20` }]}>
                    <Icon size={24} color={stat.color} strokeWidth={2} />
                  </View>
                  <View style={styles.statCardText}>
                    <Text style={styles.statValue}>{stat.value}</Text>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                  </View>
                </View>
              </Card>
            );
          })}
        </View>

        {/* Revenue Card */}
        <Card style={styles.revenueCard}>
          <View style={styles.revenueHeader}>
            <View>
              <Text style={styles.revenueLabel}>{revenueCard.label}</Text>
              <Text style={styles.revenueValue}>{revenueCard.value}</Text>
            </View>
            <View style={[styles.trendContainer, styles.trendUp]}>
              <TrendingUp size={20} color={colors.success.main} />
              <Text style={styles.trendText}>{revenueCard.change}</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity
              style={styles.quickActionItem}
              onPress={() => navigation.navigate('Classes')}
            >
              <Card style={styles.quickActionCard}>
                <Calendar size={24} color={colors.sage[600]} />
                <Text style={styles.quickActionLabel}>Classes</Text>
              </Card>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickActionItem}
              onPress={() => navigation.navigate('Bookings')}
            >
              <Card style={styles.quickActionCard}>
                <ClipboardList size={24} color={colors.info.main} />
                <Text style={styles.quickActionLabel}>Bookings</Text>
              </Card>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickActionItem}
              onPress={() => navigation.navigate('Analytics')}
            >
              <Card style={styles.quickActionCard}>
                <TrendingUp size={24} color={colors.sage[500]} />
                <Text style={styles.quickActionLabel}>Analytics</Text>
              </Card>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickActionItem}
              onPress={() => navigation.navigate('RefundManagement')}
            >
              <Card style={styles.quickActionCard}>
                <IndianRupee size={24} color={colors.warning.main} />
                <Text style={styles.quickActionLabel}>Refunds</Text>
              </Card>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <Card style={styles.activityCard}>
            {[
              { id: '1', type: 'booking', text: 'New booking for Hatha Yoga', time: '10m ago' },
              { id: '2', type: 'refund', text: 'Refund request #REF-123 approved', time: '1h ago' },
              { id: '3', type: 'class', text: 'Vinyasa Flow class started', time: '2h ago' },
            ].map((activity, idx) => (
              <View
                key={activity.id}
                style={[
                  styles.activityItem,
                  idx < 2 && styles.activityBorder
                ]}
              >
                <View style={styles.activityLeft}>
                  <View style={[styles.activityDot, { backgroundColor: activity.type === 'booking' ? colors.info.main : activity.type === 'refund' ? colors.warning.main : colors.sage[500] }]} />
                  <Text style={styles.activityText}>{activity.text}</Text>
                </View>
                <Text style={styles.activityTime}>{activity.time}</Text>
              </View>
            ))}
          </Card>
        </View>
      </ScrollView>
    </View>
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
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.body,
    color: colors.text.secondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    padding: spacing.md,
  },
  statCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statCardText: {
    flex: 1,
  },
  statValue: {
    ...typography.h2,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.secondary,
  },
  revenueCard: {
    padding: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.sage[500],
  },
  revenueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  revenueLabel: {
    ...typography.body,
    color: colors.text.inverse,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  revenueValue: {
    ...typography.h1,
    color: colors.text.inverse,
    fontWeight: '700',
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  trendUp: {
    // Already defined
  },
  trendText: {
    ...typography.bodySm,
    color: colors.text.inverse,
    fontWeight: '600',
  },
  section: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  quickActionItem: {
    flex: 1,
    minWidth: '47%',
  },
  quickActionCard: {
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
  },
  quickActionLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  seeAllText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
  },
  activityCard: {
    padding: 0,
    overflow: 'hidden',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  activityBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activityText: {
    ...typography.bodySm,
    color: colors.text.primary,
    flex: 1,
  },
  activityTime: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
});

