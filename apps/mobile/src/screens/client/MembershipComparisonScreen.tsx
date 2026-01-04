import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Badge, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { CheckCircle, Sparkles, TrendingUp, CreditCard } from 'lucide-react-native';
import { useMembershipPlans } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';
import { MembershipPlan } from '../../api/types';

export function MembershipComparisonScreen() {
  const insets = useSafeAreaInsets();
  const navigate = useNavigateToRootStack();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  // Fetch membership plans
  const { data: plansData, isLoading } = useMembershipPlans();
  const plans = plansData || [];

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  // Calculate savings compared to monthly
  const calculateSavings = (plan: MembershipPlan) => {
    if (!plans.length) return null;
    const monthlyPlan = plans.find((p: MembershipPlan) => p.durationLabel === 'month');
    if (!monthlyPlan) return null;

    const monthlyCostPerClass = monthlyPlan.price / 30; // approximate
    const planCostPerClass = plan.price / plan.duration;
    const savings = ((monthlyCostPerClass - planCostPerClass) / monthlyCostPerClass) * 100;
    return savings > 0 ? Math.round(savings) : 0;
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Compare Plans</Text>
        <Text style={styles.headerSubtitle}>
          Choose the membership plan that's right for you
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading plans...</Text>
          </View>
        ) : plans.length === 0 ? (
          <Card style={styles.emptyCard}>
            <CreditCard size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No plans available</Text>
          </Card>
        ) : (
          <View style={styles.comparisonContainer}>
            {/* Comparison Header */}
            <View style={styles.comparisonHeader}>
              <View style={styles.headerColumn} />
              {plans.map((plan: MembershipPlan) => (
                <View key={plan.id} style={styles.planColumn}>
                  {plan.popular && (
                    <Badge variant="warning" size="sm" style={styles.popularBadge}>
                      <Sparkles size={12} color={colors.text.inverse} />
                      <Text style={styles.popularText}>Most Popular</Text>
                    </Badge>
                  )}
                  <Text style={styles.planName}>{plan.name}</Text>
                  <Text style={styles.planPrice}>
                    {formatCurrency(plan.price)}
                  </Text>
                  <Text style={styles.planPeriod}>/{plan.durationLabel}</Text>
                  {calculateSavings(plan) && calculateSavings(plan)! > 0 && (
                    <Badge variant="success" size="sm" style={styles.savingsBadge}>
                      Save {calculateSavings(plan)}%
                    </Badge>
                  )}
                </View>
              ))}
            </View>

            {/* Comparison Features */}
            <View style={styles.comparisonBody}>
              <View style={styles.featureRow}>
                <Text style={styles.featureLabel}>Duration</Text>
                {plans.map((plan: MembershipPlan) => (
                  <Text key={plan.id} style={styles.featureValue}>
                    {plan.duration} days
                  </Text>
                ))}
              </View>

              <View style={styles.featureRow}>
                <Text style={styles.featureLabel}>Price</Text>
                {plans.map((plan: MembershipPlan) => (
                  <Text key={plan.id} style={styles.featureValue}>
                    {formatCurrency(plan.price)}
                  </Text>
                ))}
              </View>

              <View style={styles.featureRow}>
                <Text style={styles.featureLabel}>Features</Text>
                {plans.map((plan: MembershipPlan) => (
                  <View key={plan.id} style={styles.featuresColumn}>
                    {plan.features.map((feature: string, index: number) => (
                      <View key={index} style={styles.featureItem}>
                        <CheckCircle size={16} color={colors.success.main} />
                        <Text style={styles.featureText}>{feature}</Text>
                      </View>
                    ))}
                  </View>
                ))}
              </View>
            </View>

            {/* Select Plan Buttons */}
            <View style={styles.actionButtons}>
              {plans.map((plan: any) => (
                <Button
                  key={plan.id}
                  title={`Select ${plan.name}`}
                  variant={plan.popular ? 'primary' : 'secondary'}
                  onPress={() => {
                    setSelectedPlan(plan.id);
                    navigate.toMembershipRenewal();
                  }}
                  style={styles.selectButton}
                />
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    padding: spacing.md,
    paddingBottom: spacing.sm,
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  loadingContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text.primary,
    marginTop: spacing.md,
  },
  comparisonContainer: {
    gap: spacing.md,
  },
  comparisonHeader: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  headerColumn: {
    flex: 1,
  },
  planColumn: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  popularBadge: {
    marginBottom: spacing.xs,
  },
  popularText: {
    ...typography.bodyXs,
    color: colors.text.inverse,
    marginLeft: spacing.xs / 2,
  },
  planName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  planPrice: {
    ...typography.h2,
    color: colors.sage[600],
    fontWeight: '700',
  },
  planPeriod: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  savingsBadge: {
    marginTop: spacing.xs,
  },
  comparisonBody: {
    gap: spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    gap: spacing.sm,
  },
  featureLabel: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    flex: 1,
  },
  featureValue: {
    ...typography.body,
    color: colors.text.secondary,
    flex: 1,
    textAlign: 'center',
  },
  featuresColumn: {
    flex: 1,
    gap: spacing.xs,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
  },
  featureText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  actionButtons: {
    gap: spacing.md,
    marginTop: spacing.md,
  },
  selectButton: {
    width: '100%',
  },
});

