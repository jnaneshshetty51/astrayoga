import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Card, Button } from '../ui';
import { useAuth } from '../../contexts/AuthContext';
import { Crown, Star, Users, Building2, Calendar, CreditCard, Check, Zap } from 'lucide-react-native';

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

export function SubscriptionManagementScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');

  // Get current plan from user subscription status
  const currentPlan = SUBSCRIPTION_PLANS.find(plan =>
    user?.subscriptionStatus === 'ACTIVE_PAID' &&
    plan.price === 999 ? plan.id === 'starter' :
    plan.price === 1999 ? plan.id === 'growth' :
    plan.price === 3999 ? plan.id === 'pro' : false
  ) || SUBSCRIPTION_PLANS[1]; // Default to Growth if no match

  const handleUpgrade = (plan: SubscriptionPlan) => {
    // @ts-ignore
    navigation.navigate('MandateAuthorization', { plan, isUpgrade: true });
  };

  const handleManageBilling = () => {
    Alert.alert('Billing Management', 'Billing management coming soon!');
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

  const renderCurrentPlanCard = () => {
    if (user?.subscriptionStatus !== 'ACTIVE_PAID') {
      return (
        <Card variant="elevated" style={styles.currentPlanCard}>
          <View style={styles.trialStatus}>
            <Zap size={20} color={colors.warning} />
            <Text style={styles.trialTitle}>Trial Active</Text>
          </View>
          <Text style={styles.trialMessage}>
            Your trial includes all features. Choose a plan below to continue after trial ends.
          </Text>
        </Card>
      );
    }

    return (
      <Card variant="elevated" style={styles.currentPlanCard}>
        <View style={styles.planHeader}>
          <Text style={styles.currentPlanTitle}>{currentPlan.name}</Text>
          <Text style={styles.currentPlanPrice}>₹{currentPlan.price}/month</Text>
        </View>

        <View style={styles.planLimits}>
          <Text style={styles.limitText}>
            {currentPlan.maxClients === -1 ? 'Unlimited clients' : `Up to ${currentPlan.maxClients} clients`}
          </Text>
          <Text style={styles.limitText}>
            {currentPlan.maxLocations === -1 ? 'Unlimited locations' : `${currentPlan.maxLocations} location${currentPlan.maxLocations === 1 ? '' : 's'}`}
          </Text>
        </View>

        <View style={styles.supportLevel}>
          {getSupportIcon(currentPlan.supportLevel)}
          <Text style={styles.supportText}>{getSupportLabel(currentPlan.supportLevel)}</Text>
        </View>

        <TouchableOpacity style={styles.manageBilling} onPress={handleManageBilling}>
          <CreditCard size={16} color={colors.sage[600]} />
          <Text style={styles.manageBillingText}>Manage Billing</Text>
        </TouchableOpacity>
      </Card>
    );
  };

  const renderPlanCard = (plan: SubscriptionPlan) => {
    const isCurrentPlan = user?.subscriptionStatus === 'ACTIVE_PAID' && plan.id === currentPlan.id;
    const isSelected = selectedPlanId === plan.id;

    return (
      <Card
        key={plan.id}
        variant={isSelected ? "elevated" : "outlined"}
        style={[
          styles.planCard,
          isSelected && styles.planCardSelected,
          plan.popular && styles.planCardPopular,
          isCurrentPlan && styles.currentPlanHighlight,
        ]}
      >
        {plan.popular && (
          <View style={styles.popularBadge}>
            <Star size={12} color={colors.background.primary} />
            <Text style={styles.popularText}>Most Popular</Text>
          </View>
        )}

        {isCurrentPlan && (
          <View style={styles.currentBadge}>
            <Check size={12} color={colors.success} />
            <Text style={styles.currentText}>Current Plan</Text>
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
          {plan.features.slice(0, 4).map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Check size={14} color={colors.success} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
          {plan.features.length > 4 && (
            <Text style={styles.moreFeatures}>+{plan.features.length - 4} more features</Text>
          )}
        </View>

        {!isCurrentPlan && (
          <Button
            title={user?.subscriptionStatus === 'ACTIVE_PAID' ? 'Upgrade' : 'Choose Plan'}
            onPress={() => handleUpgrade(plan)}
            variant={plan.popular ? "primary" : "secondary"}
            size="sm"
            style={styles.planButton}
          />
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Subscription</Text>
          <Text style={styles.subtitle}>Manage your plan and billing</Text>
        </View>

        {/* Current Plan */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Plan</Text>
          {renderCurrentPlanCard()}
        </View>

        {/* Available Plans */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {user?.subscriptionStatus === 'ACTIVE_PAID' ? 'Upgrade Options' : 'Choose Your Plan'}
          </Text>

          <View style={styles.plansContainer}>
            {SUBSCRIPTION_PLANS.map(renderPlanCard)}
          </View>
        </View>

        {/* Billing History */}
        {user?.subscriptionStatus === 'ACTIVE_PAID' && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Billing History</Text>
            <Card variant="outlined" style={styles.billingCard}>
              <TouchableOpacity style={styles.billingItem} onPress={handleManageBilling}>
                <View style={styles.billingInfo}>
                  <Calendar size={20} color={colors.text.muted} />
                  <View>
                    <Text style={styles.billingTitle}>View Invoices</Text>
                    <Text style={styles.billingSubtitle}>Download and view past invoices</Text>
                  </View>
                </View>
                <Text style={styles.arrow}>→</Text>
              </TouchableOpacity>
            </Card>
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
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
  },
  section: {
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  currentPlanCard: {
    padding: spacing.lg,
  },
  trialStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  trialTitle: {
    ...typography.h4,
    color: colors.warning,
  },
  trialMessage: {
    ...typography.body,
    color: colors.text.muted,
    lineHeight: 20,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  currentPlanTitle: {
    ...typography.h3,
    color: colors.text.primary,
  },
  currentPlanPrice: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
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
  manageBilling: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
  },
  manageBillingText: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '500',
  },
  plansContainer: {
    gap: spacing.lg,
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
  currentPlanHighlight: {
    borderColor: colors.success,
    backgroundColor: colors.success + '05',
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
  currentBadge: {
    position: 'absolute',
    top: -12,
    right: spacing.lg,
    backgroundColor: colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: spacing.sm,
  },
  currentText: {
    ...typography.labelSm,
    color: colors.background.primary,
    fontWeight: '600',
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
  featuresList: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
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
  moreFeatures: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontStyle: 'italic',
    marginTop: spacing.xs,
  },
  planButton: {
    marginTop: spacing.sm,
  },
  billingCard: {
    padding: 0,
  },
  billingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  billingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  billingTitle: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
  },
  billingSubtitle: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  arrow: {
    ...typography.h4,
    color: colors.text.muted,
  },
});
