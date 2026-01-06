import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button } from '../ui';
import { CheckCircle, Calendar, CreditCard, Crown, Sparkles } from 'lucide-react-native';

interface RouteParams {
  plan: {
    id: string;
    name: string;
    price: number;
    interval: 'month';
  };
  isUpgrade?: boolean;
}

export function SubscriptionSuccessScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { plan, isUpgrade = false } = route.params as RouteParams;

  // Calculate next billing date (1 month from now)
  const nextBillingDate = new Date();
  nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleGoToDashboard = () => {
    // Reset navigation to main app
    // @ts-ignore
    navigation.reset({
      index: 0,
      routes: [{ name: 'OrganizationAdminMain' }],
    });
  };

  const handleExploreFeatures = () => {
    // @ts-ignore
    navigation.navigate('OrganizationAdminMain', {
      screen: 'Analytics',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.success} />

      <View style={styles.content}>
        {/* Success Animation */}
        <View style={styles.animationContainer}>
          <View style={styles.successIcon}>
            <CheckCircle size={64} color={colors.background.primary} />
          </View>
          <View style={styles.sparklesContainer}>
            <Sparkles size={24} color={colors.success} style={styles.sparkle1} />
            <Sparkles size={20} color={colors.success} style={styles.sparkle2} />
            <Sparkles size={18} color={colors.success} style={styles.sparkle3} />
          </View>
        </View>

        {/* Success Message */}
        <View style={styles.messageContainer}>
          <Text style={styles.title}>
            {isUpgrade ? '🎉 Plan Upgraded!' : '🎉 Welcome to AstraYoga!'}
          </Text>
          <Text style={styles.subtitle}>
            Your {plan.name} plan is now active
          </Text>

          <View style={styles.planCard}>
            <View style={styles.planHeader}>
              <View style={styles.planInfo}>
                <Crown size={20} color={colors.primary} />
                <Text style={styles.planName}>{plan.name}</Text>
              </View>
              <Text style={styles.planPrice}>₹{plan.price.toLocaleString()}/month</Text>
            </View>

            <View style={styles.billingInfo}>
              <View style={styles.billingRow}>
                <CreditCard size={18} color={colors.text.primary} />
                <View style={styles.billingContent}>
                  <Text style={styles.billingLabel}>Next billing date</Text>
                  <Text style={styles.billingValue}>{formatDate(nextBillingDate)}</Text>
                </View>
              </View>

              <View style={styles.billingRow}>
                <Calendar size={18} color={colors.text.primary} />
                <View style={styles.billingContent}>
                  <Text style={styles.billingLabel}>Monthly amount</Text>
                  <Text style={styles.billingValue}>₹{plan.price.toLocaleString()}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Features Unlocked */}
        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>
            {isUpgrade ? 'New Features Unlocked' : 'Everything Included'}
          </Text>

          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Unlimited client management</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Advanced analytics & reporting</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Priority customer support</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Store integration & commissions</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Secure payment processing</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <Button
            title="Go to Dashboard"
            onPress={handleGoToDashboard}
            fullWidth
            size="lg"
            style={styles.primaryButton}
          />

          <TouchableOpacity style={styles.secondaryButton} onPress={handleExploreFeatures}>
            <Text style={styles.secondaryButtonText}>Explore Analytics</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Note */}
        <Text style={styles.footerNote}>
          Questions? Contact our support team anytime.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.success,
  },
  content: {
    flex: 1,
    backgroundColor: colors.background.primary,
    borderTopLeftRadius: spacing['2xl'],
    borderTopRightRadius: spacing['2xl'],
    marginTop: spacing['4xl'],
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
    paddingBottom: spacing['2xl'],
  },
  animationContainer: {
    alignItems: 'center',
    position: 'relative',
    marginBottom: spacing.xl,
  },
  successIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sparklesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkle1: {
    position: 'absolute',
    top: -10,
    right: -20,
  },
  sparkle2: {
    position: 'absolute',
    bottom: -15,
    left: -25,
  },
  sparkle3: {
    position: 'absolute',
    top: -20,
    left: -15,
  },
  messageContainer: {
    alignItems: 'center',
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
    marginBottom: spacing.xl,
  },
  planCard: {
    backgroundColor: colors.success + '10',
    borderRadius: spacing.lg,
    padding: spacing.lg,
    width: '100%',
    marginBottom: spacing.lg,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  planInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  planName: {
    ...typography.h3,
    color: colors.text.primary,
    fontWeight: '600',
  },
  planPrice: {
    ...typography.body,
    color: colors.success,
    fontWeight: '700',
    fontSize: 16,
  },
  billingInfo: {
    gap: spacing.md,
  },
  billingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  billingContent: {
    flex: 1,
  },
  billingLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginBottom: spacing.xs / 2,
  },
  billingValue: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
  },
  featuresContainer: {
    marginBottom: spacing['2xl'],
  },
  featuresTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  featureList: {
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
  actionsContainer: {
    marginBottom: spacing.xl,
  },
  primaryButton: {
    marginBottom: spacing.md,
  },
  secondaryButton: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  secondaryButtonText: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  footerNote: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 16,
  },
});
