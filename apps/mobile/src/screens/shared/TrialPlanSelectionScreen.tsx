import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button, Card } from '../ui';
import { Check, Star, Users, Building2, Zap, Crown } from 'lucide-react-native';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month';
  popular?: boolean;
  features: string[];
  maxClients?: number;
  maxLocations?: number;
  supportLevel: 'basic' | 'priority' | 'premium';
}

const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 999,
    interval: 'month',
    features: [
      'Up to 50 clients',
      '1 location',
      'Class scheduling',
      'Basic analytics',
      'Email support',
      'Payment collection',
    ],
    maxClients: 50,
    maxLocations: 1,
    supportLevel: 'basic',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 1999,
    interval: 'month',
    popular: true,
    features: [
      'Up to 200 clients',
      '3 locations',
      'Advanced analytics',
      'Priority support',
      'Store integration',
      'Custom reports',
      'Marketing tools',
    ],
    maxClients: 200,
    maxLocations: 3,
    supportLevel: 'priority',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 3999,
    interval: 'month',
    features: [
      'Unlimited clients',
      'Unlimited locations',
      'White-label app',
      'Dedicated manager',
      'API access',
      'Advanced integrations',
      'Custom development',
    ],
    maxClients: -1, // unlimited
    maxLocations: -1, // unlimited
    supportLevel: 'premium',
  },
];

export function TrialPlanSelectionScreen() {
  const navigation = useNavigation();
  const [selectedPlanId, setSelectedPlanId] = useState<string>('growth');

  const selectedPlan = SUBSCRIPTION_PLANS.find(plan => plan.id === selectedPlanId);

  const handleContinue = () => {
    if (selectedPlan) {
      // @ts-ignore
      navigation.navigate('MandateAuthorization', { plan: selectedPlan });
    }
  };

  const getSupportIcon = (level: string) => {
    switch (level) {
      case 'basic': return <Users size={16} color={colors.text.muted} />;
      case 'priority': return <Star size={16} color={colors.warning} />;
      case 'premium': return <Crown size={16} color={colors.primary} />;
      default: return <Users size={16} color={colors.text.muted} />;
    }
  };

  const getSupportLabel = (level: string) => {
    switch (level) {
      case 'basic': return 'Basic Support';
      case 'priority': return 'Priority Support';
      case 'premium': return 'Premium Support';
      default: return 'Support';
    }
  };

  const renderPlanCard = (plan: SubscriptionPlan) => {
    const isSelected = selectedPlanId === plan.id;

    return (
      <Card
        key={plan.id}
        variant={isSelected ? "elevated" : "outlined"}
        style={[
          styles.planCard,
          isSelected && styles.planCardSelected,
          plan.popular && styles.planCardPopular,
        ]}
        onPress={() => setSelectedPlanId(plan.id)}
      >
        {plan.popular && (
          <View style={styles.popularBadge}>
            <Star size={12} color={colors.background.primary} />
            <Text style={styles.popularText}>Most Popular</Text>
          </View>
        )}

        <View style={styles.planHeader}>
          <Text style={styles.planName}>{plan.name}</Text>
          <View style={styles.planPrice}>
            <Text style={styles.priceAmount}>₹{plan.price.toLocaleString()}</Text>
            <Text style={styles.priceInterval}>/{plan.interval}</Text>
          </View>
        </View>

        <View style={styles.planLimits}>
          <Text style={styles.limitText}>
            {plan.maxClients === -1 ? 'Unlimited clients' : `Up to ${plan.maxClients} clients`}
          </Text>
          <Text style={styles.limitText}>
            {plan.maxLocations === -1 ? 'Unlimited locations' : `${plan.maxLocations} location${plan.maxLocations === 1 ? '' : 's'}`}
          </Text>
        </View>

        <View style={styles.supportLevel}>
          {getSupportIcon(plan.supportLevel)}
          <Text style={styles.supportText}>{getSupportLabel(plan.supportLevel)}</Text>
        </View>

        <View style={styles.featuresList}>
          {plan.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Check size={16} color={colors.success} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <View style={styles.selectionIndicator}>
          {isSelected && <View style={styles.selectedDot} />}
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Choose Your Plan</Text>
          <Text style={styles.subtitle}>
            Select the perfect plan for your yoga studio. All plans include the 7-day free trial.
          </Text>
        </View>

        {/* Plans */}
        <View style={styles.plansContainer}>
          {SUBSCRIPTION_PLANS.map(renderPlanCard)}
        </View>

        {/* Selected Plan Summary */}
        {selectedPlan && (
          <Card variant="outlined" style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Your Selection</Text>
            <View style={styles.summaryContent}>
              <View style={styles.summaryPlan}>
                <Text style={styles.summaryPlanName}>{selectedPlan.name}</Text>
                <Text style={styles.summaryPlanPrice}>
                  ₹{selectedPlan.price.toLocaleString()}/month
                </Text>
              </View>
              <Text style={styles.trialNote}>
                7-day free trial • No charges during trial • Cancel anytime
              </Text>
            </View>
          </Card>
        )}

        {/* CTA */}
        <View style={styles.ctaSection}>
          <Button
            title="Continue to Payment Setup"
            onPress={handleContinue}
            fullWidth
            size="lg"
            style={styles.primaryButton}
          />
          <Text style={styles.disclaimer}>
            You won't be charged during the trial. Setup secure payment authorization to start.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    marginBottom: spacing['2xl'],
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
  plansContainer: {
    gap: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  planCard: {
    position: 'relative',
    padding: spacing.lg,
  },
  planCardSelected: {
    borderColor: colors.sage[500],
    borderWidth: 2,
  },
  planCardPopular: {
    borderColor: colors.warning,
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: colors.warning,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: spacing.sm,
    elevation: 4,
    shadowColor: colors.warning,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  popularText: {
    ...typography.labelSm,
    color: colors.background.primary,
    fontWeight: '600',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  planName: {
    ...typography.h3,
    color: colors.text.primary,
  },
  planPrice: {
    alignItems: 'flex-end',
  },
  priceAmount: {
    ...typography.h2,
    color: colors.sage[600],
    fontWeight: '700',
  },
  priceInterval: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  planLimits: {
    marginBottom: spacing.md,
  },
  limitText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginBottom: spacing.xs / 2,
  },
  supportLevel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  supportText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontWeight: '500',
  },
  featuresList: {
    gap: spacing.sm,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  featureText: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
  selectionIndicator: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  selectedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.sage[500],
  },
  summaryCard: {
    marginBottom: spacing['2xl'],
  },
  summaryTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  summaryContent: {
    gap: spacing.sm,
  },
  summaryPlan: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryPlanName: {
    ...typography.h4,
    color: colors.text.primary,
  },
  summaryPlanPrice: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  trialNote: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontStyle: 'italic',
  },
  ctaSection: {
    alignItems: 'center',
  },
  primaryButton: {
    marginBottom: spacing.lg,
  },
  disclaimer: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 16,
    maxWidth: 300,
  },
});
