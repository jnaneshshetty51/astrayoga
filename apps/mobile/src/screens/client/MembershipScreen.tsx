import React, { useMemo } from 'react';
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
import { Card, Badge, Button } from '../../components/ui';
import { AnimatedRefreshControl } from '../../components/ui/AnimatedRefreshControl';
import { useAuth } from '../../contexts/AuthContext';
import {
  CreditCard,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  History,
  Sparkles,
} from 'lucide-react-native';
import { useCurrentMembership, useMembershipPlans, usePaymentHistory } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';

export function MembershipScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const { user } = useAuth();

  // Fetch membership data from API
  const {
    data: membershipData,
    isLoading: isLoadingMembership,
    isRefetching: isRefetchingMembership,
    refetch: refetchMembership,
  } = useCurrentMembership();

  const {
    data: plansData,
    isLoading: isLoadingPlans,
    isRefetching: isRefetchingPlans,
    refetch: refetchPlans,
  } = useMembershipPlans();

  const {
    data: paymentHistoryData,
    isLoading: isLoadingPayments,
    isRefetching: isRefetchingPayments,
    refetch: refetchPayments,
  } = usePaymentHistory();

  const membership = membershipData?.membership;
  const plans = plansData?.plans || [];
  const payments = paymentHistoryData?.payments || [];

  // Calculate days remaining
  const daysRemaining = useMemo(() => {
    if (!membership?.endDate) return 0;
    const endDate = new Date(membership.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  }, [membership?.endDate]);

  const isLoading = isLoadingMembership || isLoadingPlans || isLoadingPayments;
  const isRefetching = isRefetchingMembership || isRefetchingPlans || isRefetchingPayments;

  const onRefresh = () => {
    refetchMembership();
    refetchPlans();
    refetchPayments();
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

  // Format currency
  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <AnimatedRefreshControl
            refreshing={isRefetching}
            onRefresh={onRefresh}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Membership</Text>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading membership...</Text>
          </View>
        ) : (
          <>
            {/* Current Plan Card */}
            {membership ? (
              <Card variant="elevated" style={styles.currentPlanCard}>
                <View style={styles.currentPlanGradient}>
                  <View style={styles.currentPlanHeader}>
                    <View>
                      <Text style={styles.currentPlanLabel}>Current Plan</Text>
                      <Text style={styles.currentPlanName}>
                        {membership.plan.name}
                      </Text>
                    </View>
                    <Badge 
                      label={membership.status === 'active' ? 'Active' : membership.status === 'expired' ? 'Expired' : 'Cancelled'} 
                      variant={membership.status === 'active' ? 'success' : 'error'} 
                    />
                  </View>

                  <View style={styles.currentPlanDetails}>
                    <View style={styles.planDetailRow}>
                      <Calendar size={16} color={colors.sage[200]} />
                      <Text style={styles.planDetailText}>
                        Expires: {formatDate(membership.endDate)}
                      </Text>
                    </View>
                    <View style={styles.planDetailRow}>
                      <Clock size={16} color={colors.sage[200]} />
                      <Text style={styles.planDetailText}>
                        {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} remaining
                      </Text>
                    </View>
                  </View>

                  {daysRemaining <= 7 && membership.status === 'active' && (
                    <View style={styles.renewalAlert}>
                      <AlertCircle size={16} color={colors.warning.main} />
                      <Text style={styles.renewalAlertText}>
                        Renew soon to avoid interruption
                      </Text>
                    </View>
                  )}

                  {membership.status === 'active' && (
                    <Button
                      title="Renew Membership"
                      variant="secondary"
                      size="md"
                      fullWidth
                      style={styles.renewButton}
                      onPress={() => navigateToRootStack.toMembershipRenewal()}
                    />
                  )}
                </View>
              </Card>
            ) : (
              <Card variant="outlined" style={styles.noMembershipCard}>
                <View style={styles.noMembershipContent}>
                  <AlertCircle size={48} color={colors.text.muted} />
                  <Text style={styles.noMembershipTitle}>No Active Membership</Text>
                  <Text style={styles.noMembershipSubtitle}>
                    Choose a plan below to get started
                  </Text>
                </View>
              </Card>
            )}
          </>
        )}

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard} padding="md">
            <Text style={styles.statValue}>12</Text>
            <Text style={styles.statLabel}>Classes this month</Text>
          </Card>
          <Card style={styles.statCard} padding="md">
            <Text style={styles.statValue}>47</Text>
            <Text style={styles.statLabel}>Total classes</Text>
          </Card>
        </View>

        {/* Other Plans Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Available Plans</Text>
          <TouchableOpacity 
            style={styles.viewAllButton}
            onPress={() => navigateToRootStack.toMembershipComparison()}
          >
            <TrendingUp size={16} color={colors.sage[600]} />
            <Text style={styles.viewAllText}>Compare</Text>
          </TouchableOpacity>
        </View>

        {isLoadingPlans ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={colors.sage[500]} />
          </View>
        ) : plans.length > 0 ? (
          plans.map((plan) => (
            <Card
              key={plan.id}
              variant="outlined"
              style={[styles.planCard, plan.popular && styles.planCardPopular]}
              onPress={() => navigateToRootStack.toMembershipRenewal()}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Sparkles size={12} color={colors.terracotta[500]} />
                  <Text style={styles.popularText}>Most Popular</Text>
                </View>
              )}
              <View style={styles.planHeader}>
                <View>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <View style={styles.planPriceRow}>
                    <Text style={styles.planPrice}>{formatCurrency(plan.price)}</Text>
                    <Text style={styles.planPeriod}>/{plan.durationLabel}</Text>
                  </View>
                  {plan.description && (
                    <Text style={styles.planDescription}>{plan.description}</Text>
                  )}
                </View>
                <ChevronRight size={20} color={colors.text.muted} />
              </View>
              <View style={styles.planFeatures}>
                {plan.features.map((feature, index) => (
                  <View key={index} style={styles.featureRow}>
                    <CheckCircle size={14} color={colors.sage[500]} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </Card>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No plans available</Text>
          </View>
        )}

        {/* Payment History */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Payment History</Text>
          <TouchableOpacity 
            style={styles.viewAllButton}
            onPress={() => navigateToRootStack.toPaymentHistory()}
          >
            <History size={16} color={colors.sage[600]} />
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {isLoadingPayments ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={colors.sage[500]} />
          </View>
        ) : payments.length > 0 ? (
          payments.slice(0, 3).map((payment) => (
            <Card key={payment.id} variant="outlined" style={styles.paymentCard}>
              <View style={styles.paymentRow}>
                <View>
                  <Text style={styles.paymentDescription}>
                    {payment.description || 'Membership Payment'}
                  </Text>
                  <Text style={styles.paymentDate}>{formatDate(payment.createdAt)}</Text>
                </View>
                <View style={styles.paymentRight}>
                  <Text style={styles.paymentAmount}>{formatCurrency(payment.amount)}</Text>
                  <Badge 
                    label={payment.status === 'paid' ? 'Paid' : payment.status === 'pending' ? 'Pending' : 'Failed'} 
                    variant={payment.status === 'paid' ? 'success' : payment.status === 'pending' ? 'warning' : 'error'} 
                    size="sm" 
                  />
                </View>
              </View>
            </Card>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No payment history</Text>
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
  currentPlanCard: {
    marginBottom: spacing.lg,
    overflow: 'hidden',
    padding: 0,
  },
  currentPlanGradient: {
    backgroundColor: colors.sage[600],
    padding: spacing.lg,
    borderRadius: borderRadius.xl,
  },
  currentPlanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  currentPlanLabel: {
    ...typography.labelSm,
    color: colors.sage[200],
    marginBottom: spacing.xs,
  },
  currentPlanName: {
    ...typography.h3,
    color: colors.text.inverse,
  },
  currentPlanDetails: {
    marginBottom: spacing.md,
  },
  planDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  planDetailText: {
    ...typography.body,
    color: colors.sage[100],
  },
  renewalAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(255, 152, 0, 0.15)',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.lg,
  },
  renewalAlertText: {
    ...typography.bodySm,
    color: colors.warning.main,
    fontWeight: '500',
  },
  renewButton: {
    backgroundColor: colors.terracotta[500],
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
  statValue: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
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
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  viewAllText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  planCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  planCardPopular: {
    borderColor: colors.terracotta[300],
    borderWidth: 2,
  },
  popularBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  popularText: {
    ...typography.labelSm,
    color: colors.terracotta[500],
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  planName: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  planPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    ...typography.h4,
    color: colors.sage[600],
  },
  planPeriod: {
    ...typography.body,
    color: colors.text.muted,
  },
  planFeatures: {
    gap: spacing.xs,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  featureText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  paymentCard: {
    marginBottom: spacing.sm,
    padding: spacing.lg,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentDescription: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  paymentDate: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  paymentRight: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  paymentAmount: {
    ...typography.h5,
    color: colors.text.primary,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  noMembershipCard: {
    marginBottom: spacing.lg,
    padding: spacing.xl,
  },
  noMembershipContent: {
    alignItems: 'center',
  },
  noMembershipTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  noMembershipSubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
  },
  planDescription: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.text.muted,
  },
});

