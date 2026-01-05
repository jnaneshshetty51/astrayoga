import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import {
  Calendar,
  Users,
  UserCog,
  TrendingUp,
  Activity,
  MapPin,
  DollarSign,
} from 'lucide-react-native';
import { useAuth } from '../../contexts/AuthContext';
import { useAdminLocationStats, useLocationProfile } from '../../hooks/useLocation';

export function LocationManagerDashboardScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const [refreshing, setRefreshing] = React.useState(false);

  // Fetch location stats and profile
  const { data: statsData, isLoading: loadingStats, refetch: refetchStats } = useAdminLocationStats();
  const { data: locationProfile, isLoading: loadingProfile, refetch: refetchProfile } = useLocationProfile();

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchStats(), refetchProfile()]);
    setRefreshing(false);
  }, [refetchStats, refetchProfile]);

  // Use real data or fallback
  const stats = statsData || {
    totalClasses: 0,
    totalClients: 0,
    totalStaff: 0,
    todayClasses: 0,
    upcomingClasses: 0,
    monthlyRevenue: 0,
    attendanceRate: 0,
    activeMemberships: 0,
  };

  const statCards = [
    {
      id: 'classes',
      label: 'Total Classes',
      value: stats.totalClasses.toString(),
      icon: Calendar,
      color: colors.sage[600],
    },
    {
      id: 'clients',
      label: 'Total Clients',
      value: stats.totalClients.toString(),
      icon: Users,
      color: colors.sage[500],
    },
    {
      id: 'staff',
      label: 'Staff Members',
      value: stats.totalStaff.toString(),
      icon: UserCog,
      color: colors.sage[700],
    },
    {
      id: 'memberships',
      label: 'Active Members',
      value: stats.activeMemberships.toString(),
      icon: Users,
      color: colors.sage[400],
    },
  ];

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
          <View style={styles.locationHeader}>
            <MapPin size={20} color={colors.sage[600]} />
            <Text style={styles.locationName}>
              {locationProfile?.name || 'My Location'}
            </Text>
          </View>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <Text style={styles.headerSubtitle}>Location overview</Text>
        </View>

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

        {/* Revenue & Attendance Card */}
        <View style={styles.dualCardRow}>
          <Card style={styles.halfCard}>
            <View style={styles.halfCardContent}>
              <DollarSign size={24} color={colors.sage[600]} />
              <Text style={styles.halfCardLabel}>Monthly Revenue</Text>
              <Text style={styles.halfCardValue}>₹{stats.monthlyRevenue.toLocaleString()}</Text>
            </View>
          </Card>
          <Card style={styles.halfCard}>
            <View style={styles.halfCardContent}>
              <TrendingUp size={24} color={colors.success.main} />
              <Text style={styles.halfCardLabel}>Attendance Rate</Text>
              <Text style={styles.halfCardValue}>{stats.attendanceRate}%</Text>
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Overview</Text>
          <View style={styles.quickActionsGrid}>
            <Card style={styles.quickActionCard}>
              <View style={styles.quickActionContent}>
                <Calendar size={24} color={colors.sage[600]} />
                <Text style={styles.quickActionLabel}>Today's Classes</Text>
                <Text style={styles.quickActionValue}>{stats.todayClasses}</Text>
              </View>
            </Card>
            <Card style={styles.quickActionCard}>
              <View style={styles.quickActionContent}>
                <Activity size={24} color={colors.info.main} />
                <Text style={styles.quickActionLabel}>Upcoming</Text>
                <Text style={styles.quickActionValue}>{stats.upcomingClasses}</Text>
              </View>
            </Card>
          </View>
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
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  locationName: {
    ...typography.h3,
    color: colors.sage[600],
    fontWeight: '600',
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
  dualCardRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  halfCard: {
    flex: 1,
    padding: spacing.md,
  },
  halfCardContent: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  halfCardLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  halfCardValue: {
    ...typography.h2,
    color: colors.text.primary,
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
  quickActionCard: {
    flex: 1,
    minWidth: '47%',
    padding: spacing.md,
  },
  quickActionContent: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  quickActionLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  quickActionValue: {
    ...typography.h2,
    color: colors.text.primary,
    fontWeight: '600',
  },
});

