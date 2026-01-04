import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge } from '../../components/ui';
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  DollarSign,
  ChevronRight,
  Clock,
  ChevronDown,
} from 'lucide-react-native';
import { useInstructorEarnings, usePayoutHistory } from '../../hooks';
import * as Haptics from 'expo-haptics';

type TabType = 'overview' | 'history';

// Generate list of months for selector (last 12 months)
const generateMonthOptions = () => {
  const months = [];
  const today = new Date();
  for (let i = 0; i < 12; i++) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    months.push({ key: monthKey, label: monthLabel });
  }
  return months;
};

export function InstructorEarningsScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [selectedMonth, setSelectedMonth] = useState<string | undefined>(undefined);
  const [showMonthSelector, setShowMonthSelector] = useState(false);

  const monthOptions = useMemo(() => generateMonthOptions(), []);

  // Fetch earnings data from API
  const {
    data: earningsData,
    isLoading: isLoadingEarnings,
    isRefetching: isRefetchingEarnings,
    refetch: refetchEarnings,
  } = useInstructorEarnings(selectedMonth);

  const {
    data: payoutHistory,
    isLoading: isLoadingPayouts,
    isRefetching: isRefetchingPayouts,
    refetch: refetchPayouts,
  } = usePayoutHistory();

  const isLoading = isLoadingEarnings || isLoadingPayouts;
  const isRefetching = isRefetchingEarnings || isRefetchingPayouts;

  const onRefresh = () => {
    refetchEarnings();
    refetchPayouts();
  };

  // Format currency
  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Calculate percentage change
  const percentageChange = useMemo(() => {
    if (!earningsData) return 0;
    if (earningsData.previousMonth === 0) return 0;
    return (
      ((earningsData.currentMonth - earningsData.previousMonth) /
        earningsData.previousMonth) *
      100
    );
  }, [earningsData]);

  // Calculate average per class
  const averagePerClass = useMemo(() => {
    if (!earningsData || !earningsData.classBreakdown.length) return 0;
    const totalClasses = earningsData.classBreakdown.reduce(
      (sum, item) => sum + item.count,
      0
    );
    return totalClasses > 0 ? earningsData.currentMonth / totalClasses : 0;
  }, [earningsData]);

  // Calculate total classes
  const totalClasses = useMemo(() => {
    if (!earningsData) return 0;
    return earningsData.classBreakdown.reduce((sum, item) => sum + item.count, 0);
  }, [earningsData]);

  // Get current month label
  const currentMonthLabel = useMemo(() => {
    if (selectedMonth) {
      const option = monthOptions.find((opt) => opt.key === selectedMonth);
      return option?.label || 'Selected Month';
    }
    const today = new Date();
    return today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [selectedMonth, monthOptions]);

  const handleMonthSelect = (monthKey: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedMonth(monthKey === monthOptions[0].key ? undefined : monthKey);
    setShowMonthSelector(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Earnings</Text>
        {activeTab === 'overview' && (
          <TouchableOpacity
            style={styles.monthSelector}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setShowMonthSelector(!showMonthSelector);
            }}
          >
            <Calendar size={16} color={colors.sage[600]} />
            <Text style={styles.monthSelectorText}>{currentMonthLabel}</Text>
            <ChevronDown size={16} color={colors.sage[600]} />
          </TouchableOpacity>
        )}
      </View>

      {/* Month Dropdown */}
      {showMonthSelector && activeTab === 'overview' && (
        <View style={styles.monthDropdown}>
          <ScrollView style={styles.monthDropdownScroll}>
            {monthOptions.map((month) => (
              <TouchableOpacity
                key={month.key}
                style={[
                  styles.monthOption,
                  selectedMonth === month.key && styles.monthOptionSelected,
                  month.key === monthOptions[0].key && !selectedMonth && styles.monthOptionSelected,
                ]}
                onPress={() => handleMonthSelect(month.key)}
              >
                <Text
                  style={[
                    styles.monthOptionText,
                    (selectedMonth === month.key || (month.key === monthOptions[0].key && !selectedMonth)) &&
                      styles.monthOptionTextSelected,
                  ]}
                >
                  {month.label}
                </Text>
                {(selectedMonth === month.key || (month.key === monthOptions[0].key && !selectedMonth)) && (
                  <Text style={styles.monthOptionCheck}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'overview' && styles.tabActive]}
          onPress={() => setActiveTab('overview')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'overview' && styles.tabTextActive,
            ]}
          >
            Overview
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'history' && styles.tabActive]}
          onPress={() => setActiveTab('history')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'history' && styles.tabTextActive,
            ]}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={onRefresh}
            colors={[colors.sage[500]]}
            tintColor={colors.sage[500]}
          />
        }
      >
        {activeTab === 'overview' ? (
          isLoadingEarnings ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.sage[500]} />
              <Text style={styles.loadingText}>Loading earnings...</Text>
            </View>
          ) : earningsData ? (
            <>
              {/* Current Month Card */}
              <Card variant="elevated" style={styles.earningsCard}>
                <View style={styles.earningsGradient}>
                  <Text style={styles.earningsLabel}>{currentMonthLabel}</Text>
                  <Text style={styles.earningsAmount}>
                    {formatCurrency(earningsData.currentMonth)}
                  </Text>
                  {percentageChange !== 0 && (
                    <View style={styles.earningsChange}>
                      {percentageChange > 0 ? (
                        <TrendingUp size={16} color={colors.success.main} />
                      ) : (
                        <TrendingDown size={16} color={colors.error.main} />
                      )}
                      <Text
                        style={[
                          styles.earningsChangeText,
                          percentageChange > 0
                            ? styles.earningsChangeTextPositive
                            : styles.earningsChangeTextNegative,
                        ]}
                      >
                        {percentageChange > 0 ? '+' : ''}
                        {percentageChange.toFixed(1)}% from last month
                      </Text>
                    </View>
                  )}

                  <View style={styles.earningsDivider} />

                  <View style={styles.pendingRow}>
                    <View>
                      <Text style={styles.pendingLabel}>Pending Payout</Text>
                      <Text style={styles.pendingAmount}>
                        {formatCurrency(earningsData.pendingPayout)}
                      </Text>
                    </View>
                    <View style={styles.payoutDateContainer}>
                      <Clock size={14} color={colors.sage[300]} />
                      <Text style={styles.payoutDateText}>
                        {formatDate(earningsData.nextPayoutDate)}
                      </Text>
                    </View>
                  </View>
                </View>
              </Card>

              {/* Class Breakdown */}
              {earningsData.classBreakdown.length > 0 && (
                <>
                  <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                      {selectedMonth ? 'Classes' : "This Month's Classes"}
                    </Text>
                  </View>

                  <Card variant="outlined" style={styles.breakdownCard}>
                    {earningsData.classBreakdown.map((classItem, index) => (
                      <View
                        key={classItem.className}
                        style={[
                          styles.breakdownRow,
                          index < earningsData.classBreakdown.length - 1 &&
                            styles.breakdownRowBorder,
                        ]}
                      >
                        <View style={styles.breakdownInfo}>
                          <Text style={styles.breakdownName}>
                            {classItem.className}
                          </Text>
                          <Text style={styles.breakdownMeta}>
                            {classItem.count} {classItem.count === 1 ? 'class' : 'classes'} ×{' '}
                            {formatCurrency(classItem.rate)}
                          </Text>
                        </View>
                        <Text style={styles.breakdownTotal}>
                          {formatCurrency(classItem.total)}
                        </Text>
                      </View>
                    ))}
                  </Card>
                </>
              )}

              {/* Quick Stats */}
              <View style={styles.statsRow}>
                <Card style={styles.statCard} padding="md">
                  <DollarSign size={20} color={colors.sage[600]} />
                  <Text style={styles.statValue}>
                    {formatCurrency(Math.round(averagePerClass))}
                  </Text>
                  <Text style={styles.statLabel}>Avg per class</Text>
                </Card>
                <Card style={styles.statCard} padding="md">
                  <Calendar size={20} color={colors.sage[600]} />
                  <Text style={styles.statValue}>{totalClasses}</Text>
                  <Text style={styles.statLabel}>Classes taught</Text>
                </Card>
              </View>
            </>
          ) : (
            <View style={styles.emptyContainer}>
              <Calendar size={48} color={colors.text.muted} />
              <Text style={styles.emptyTitle}>No earnings data</Text>
              <Text style={styles.emptySubtitle}>
                Earnings data will appear here once you start teaching classes
              </Text>
            </View>
          )
        ) : isLoadingPayouts ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading payout history...</Text>
          </View>
        ) : payoutHistory && payoutHistory.length > 0 ? (
          <>
            {/* Payout History */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Payout History</Text>
            </View>

            {payoutHistory.map((payout) => (
              <Card key={payout.id} variant="outlined" style={styles.payoutCard}>
                <View style={styles.payoutRow}>
                  <View>
                    <Text style={styles.payoutDate}>
                      {payout.paidAt ? formatDate(payout.paidAt) : payout.period}
                    </Text>
                    <Text style={styles.payoutClasses}>
                      {payout.classCount} {payout.classCount === 1 ? 'class' : 'classes'}
                    </Text>
                  </View>
                  <View style={styles.payoutRight}>
                    <Text style={styles.payoutAmount}>
                      {formatCurrency(payout.amount)}
                    </Text>
                    <Badge
                      label={
                        payout.status === 'completed'
                          ? 'Paid'
                          : payout.status === 'processing'
                          ? 'Processing'
                          : 'Pending'
                      }
                      variant={
                        payout.status === 'completed'
                          ? 'success'
                          : payout.status === 'processing'
                          ? 'info'
                          : 'warning'
                      }
                      size="sm"
                    />
                  </View>
                </View>
                <TouchableOpacity style={styles.viewDetailsButton}>
                  <Text style={styles.viewDetailsText}>View breakdown</Text>
                  <ChevronRight size={16} color={colors.sage[600]} />
                </TouchableOpacity>
              </Card>
            ))}
          </>
        ) : (
          <View style={styles.emptyContainer}>
            <Calendar size={48} color={colors.text.muted} />
            <Text style={styles.emptyTitle}>No payout history</Text>
            <Text style={styles.emptySubtitle}>
              Your payout history will appear here once payments are processed
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.sage[50],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.sage[200],
  },
  monthSelectorText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '500',
  },
  monthDropdown: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border.light,
    maxHeight: 200,
    shadowColor: colors.sand[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  monthDropdownScroll: {
    maxHeight: 200,
  },
  monthOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  monthOptionSelected: {
    backgroundColor: colors.sage[50],
  },
  monthOptionText: {
    ...typography.body,
    color: colors.text.primary,
  },
  monthOptionTextSelected: {
    color: colors.sage[700],
    fontWeight: '600',
  },
  monthOptionCheck: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.sand[200],
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  tabActive: {
    backgroundColor: colors.background.secondary,
    shadowColor: colors.sand[900],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.text.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  earningsCard: {
    marginBottom: spacing.xl,
    overflow: 'hidden',
    padding: 0,
  },
  earningsGradient: {
    backgroundColor: colors.sage[600],
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
  },
  earningsLabel: {
    ...typography.label,
    color: colors.sage[200],
    marginBottom: spacing.xs,
  },
  earningsAmount: {
    ...typography.h1,
    color: colors.text.inverse,
    marginBottom: spacing.sm,
  },
  earningsChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  earningsChangeText: {
    ...typography.bodySm,
    fontWeight: '500',
  },
  earningsChangeTextPositive: {
    color: colors.success.main,
  },
  earningsChangeTextNegative: {
    color: colors.error.main,
  },
  earningsDivider: {
    height: 1,
    backgroundColor: colors.sage[500],
    marginVertical: spacing.lg,
  },
  pendingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  pendingLabel: {
    ...typography.bodySm,
    color: colors.sage[200],
    marginBottom: spacing.xs,
  },
  pendingAmount: {
    ...typography.h4,
    color: colors.text.inverse,
  },
  payoutDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.sage[500],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  payoutDateText: {
    ...typography.bodySm,
    color: colors.sage[100],
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  breakdownCard: {
    marginBottom: spacing.lg,
    padding: 0,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  breakdownRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  breakdownInfo: {},
  breakdownName: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  breakdownMeta: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  breakdownTotal: {
    ...typography.h5,
    color: colors.sage[600],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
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
  payoutCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  payoutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  payoutDate: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  payoutClasses: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  payoutRight: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  payoutAmount: {
    ...typography.h4,
    color: colors.text.primary,
  },
  viewDetailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  viewDetailsText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  emptyTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
});

