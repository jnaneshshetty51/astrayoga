import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Badge } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import {
  Building2,
  Users,
  MapPin,
  Calendar,
  BookOpen,
  TrendingUp,
  Activity,
  DollarSign,
  CheckCircle,
  AlertCircle,
} from 'lucide-react-native';
import { usePlatformStats, usePlatformHealth } from '../../hooks/useSuperAdmin';

export function SuperAdminDashboardScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = React.useState(false);

  // Fetch platform stats and health
  const { data: statsData, isLoading: loadingStats, refetch: refetchStats } = usePlatformStats();
  const { data: healthData, isLoading: loadingHealth, refetch: refetchHealth } = usePlatformHealth();

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchStats(), refetchHealth()]);
    setRefreshing(false);
  }, [refetchStats, refetchHealth]);

  // Use real data or fallback
  const stats = statsData || {
    totalOrganizations: 0,
    totalUsers: 0,
    totalLocations: 0,
    totalClasses: 0,
    totalBookings: 0,
    monthlyRevenue: 0,
    activeSubscriptions: 0,
    newSignups: 0,
    revenuePerOrganization: 0,
  };

  const health = healthData || {
    status: 'unknown' as const,
    database: false,
    storage: false,
    api: false,
    uptime: 0,
    lastChecked: new Date().toISOString(),
  };

  const statCards = [
    {
      id: 'organizations',
      label: 'Organizations',
      value: stats.totalOrganizations.toString(),
      icon: Building2,
      color: colors.sage[600],
    },
    {
      id: 'users',
      label: 'Total Users',
      value: stats.totalUsers.toString(),
      icon: Users,
      color: colors.sage[500],
    },
    {
      id: 'locations',
      label: 'Locations',
      value: stats.totalLocations.toString(),
      icon: MapPin,
      color: colors.sage[400],
    },
    {
      id: 'classes',
      label: 'Classes',
      value: stats.totalClasses.toString(),
      icon: Calendar,
      color: colors.sage[700],
    },
  ];

  const getHealthBadgeVariant = () => {
    switch (health.status) {
      case 'healthy':
        return 'success' as const;
      case 'degraded':
        return 'warning' as const;
      default:
        return 'error' as const;
    }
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
          <Text style={styles.headerTitle}>Platform Dashboard</Text>
          <Text style={styles.headerSubtitle}>Global platform overview</Text>
        </View>

        {/* Platform Health */}
        <Card style={styles.healthCard}>
          <View style={styles.healthHeader}>
            <View style={styles.healthTitleContainer}>
              <Activity size={20} color={colors.sage[600]} />
              <Text style={styles.healthTitle}>Platform Health</Text>
            </View>
            <Badge
              variant={getHealthBadgeVariant()}
              size="sm"
              label={health.status.toUpperCase()}
            />
          </View>
          <View style={styles.healthDetails}>
            <View style={styles.healthItem}>
              {health.database ? (
                <CheckCircle size={16} color={colors.success.main} />
              ) : (
                <AlertCircle size={16} color={colors.error.main} />
              )}
              <Text style={styles.healthItemText}>Database</Text>
            </View>
            <View style={styles.healthItem}>
              {health.storage ? (
                <CheckCircle size={16} color={colors.success.main} />
              ) : (
                <AlertCircle size={16} color={colors.error.main} />
              )}
              <Text style={styles.healthItemText}>Storage</Text>
            </View>
            <View style={styles.healthItem}>
              {health.api ? (
                <CheckCircle size={16} color={colors.success.main} />
              ) : (
                <AlertCircle size={16} color={colors.error.main} />
              )}
              <Text style={styles.healthItemText}>API</Text>
            </View>
            <View style={styles.healthItem}>
              <Text style={styles.healthItemText}>
                Uptime: {health.uptime.toFixed(2)}%
              </Text>
            </View>
          </View>
        </Card>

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

        {/* Revenue & Activity Card */}
        <Card style={styles.revenueCard}>
          <View style={styles.revenueHeader}>
            <DollarSign size={24} color={colors.text.inverse} />
            <View style={styles.revenueInfo}>
              <Text style={styles.revenueLabel}>Monthly Revenue</Text>
              <Text style={styles.revenueValue}>₹{stats.monthlyRevenue.toLocaleString()}</Text>
            </View>
          </View>
          <View style={styles.revenueDetails}>
            <View style={styles.revenueDetail}>
              <Text style={styles.revenueDetailLabel}>Per Organization</Text>
              <Text style={styles.revenueDetailValue}>₹{stats.revenuePerOrganization.toLocaleString()}</Text>
            </View>
            <View style={styles.revenueDetail}>
              <Text style={styles.revenueDetailLabel}>Active Subscriptions</Text>
              <Text style={styles.revenueDetailValue}>{stats.activeSubscriptions}</Text>
            </View>
          </View>
        </Card>

        {/* Activity Stats */}
        <View style={styles.activitySection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Card style={styles.activityCard}>
            <View style={styles.activityRow}>
              <BookOpen size={20} color={colors.text.secondary} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityLabel}>Total Bookings</Text>
                <Text style={styles.activityValue}>{stats.totalBookings.toLocaleString()}</Text>
              </View>
            </View>
            <View style={styles.activityRow}>
              <TrendingUp size={20} color={colors.success.main} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityLabel}>New Signups (This Month)</Text>
                <Text style={styles.activityValue}>{stats.newSignups}</Text>
              </View>
            </View>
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
  healthCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  healthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  healthTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  healthTitle: {
    ...typography.h3,
    color: colors.text.primary,
  },
  healthDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  healthItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  healthItemText: {
    ...typography.bodySm,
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
    marginBottom: spacing.md,
    backgroundColor: colors.sage[600],
  },
  revenueHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  revenueInfo: {
    flex: 1,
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
  revenueDetails: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.2)',
  },
  revenueDetail: {
    flex: 1,
  },
  revenueDetailLabel: {
    ...typography.bodySm,
    color: colors.text.inverse,
    opacity: 0.9,
    marginBottom: spacing.xs / 2,
  },
  revenueDetailValue: {
    ...typography.h3,
    color: colors.text.inverse,
    fontWeight: '600',
  },
  activitySection: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  activityCard: {
    padding: spacing.md,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  activityInfo: {
    flex: 1,
  },
  activityLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  activityValue: {
    ...typography.h3,
    color: colors.text.primary,
    fontWeight: '600',
  },
});

