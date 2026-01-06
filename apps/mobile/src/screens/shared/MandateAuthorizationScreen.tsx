import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button, Card } from '../ui';
import { Shield, CreditCard, Calendar, CheckCircle, AlertTriangle } from 'lucide-react-native';

interface RouteParams {
  plan: {
    id: string;
    name: string;
    price: number;
    interval: 'month';
  };
}

export function MandateAuthorizationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { plan } = route.params as RouteParams;

  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Calculate trial end date and billing start date
  const trialEndDate = new Date();
  trialEndDate.setDate(trialEndDate.getDate() + 7);

  const billingStartDate = new Date(trialEndDate);
  billingStartDate.setDate(billingStartDate.getDate() + 1);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleAuthorizeMandate = async () => {
    if (!agreedToTerms) {
      Alert.alert('Terms Required', 'Please agree to the terms and conditions to continue.');
      return;
    }

    setLoading(true);
    try {
      // TODO: Integrate with Razorpay Mandate API
      // For now, simulate the process
      Alert.alert(
        'Mandate Authorized',
        'Your payment authorization has been set up successfully. Your trial will start now.',
        [
          {
            text: 'Continue',
            onPress: () => {
              // @ts-ignore
              navigation.navigate('TrialStarted');
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Authorization Failed', error.message || 'Failed to set up payment authorization.');
    } finally {
      setLoading(false);
    }
  };

  const handleSkipForNow = () => {
    Alert.alert(
      'Skip Payment Setup?',
      'You can set up payment authorization later, but your trial will start immediately. You\'ll need to complete payment setup before the trial ends to avoid service interruption.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip for Now',
          style: 'destructive',
          onPress: () => {
            // @ts-ignore
            navigation.navigate('TrialStarted');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Shield size={32} color={colors.sage[600]} />
          </View>
          <Text style={styles.title}>Secure Payment Setup</Text>
          <Text style={styles.subtitle}>
            Authorize automatic payments for your subscription
          </Text>
        </View>

        {/* Plan Summary */}
        <Card variant="elevated" style={styles.planCard}>
          <Text style={styles.sectionTitle}>Selected Plan</Text>
          <View style={styles.planSummary}>
            <View style={styles.planInfo}>
              <Text style={styles.planName}>{plan.name}</Text>
              <Text style={styles.planPrice}>₹{plan.price.toLocaleString()}/month</Text>
            </View>
            <View style={styles.trialBadge}>
              <Text style={styles.trialBadgeText}>7-Day Free Trial</Text>
            </View>
          </View>
        </Card>

        {/* Payment Authorization Details */}
        <Card variant="elevated" style={styles.authorizationCard}>
          <Text style={styles.sectionTitle}>Payment Authorization</Text>

          <View style={styles.authDetails}>
            <View style={styles.detailRow}>
              <CreditCard size={20} color={colors.text.muted} />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Monthly Amount</Text>
                <Text style={styles.detailValue}>₹{plan.price.toLocaleString()}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Calendar size={20} color={colors.text.muted} />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Billing Frequency</Text>
                <Text style={styles.detailValue}>Monthly</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <CheckCircle size={20} color={colors.success} />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>Trial End Date</Text>
                <Text style={styles.detailValue}>{formatDate(trialEndDate)}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Calendar size={20} color={colors.sage[600]} />
              <View style={styles.detailContent}>
                <Text style={styles.detailLabel}>First Billing Date</Text>
                <Text style={styles.detailValue}>{formatDate(billingStartDate)}</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Important Notes */}
        <Card variant="outlined" style={styles.notesCard}>
          <View style={styles.noteHeader}>
            <AlertTriangle size={20} color={colors.warning} />
            <Text style={styles.noteTitle}>Important</Text>
          </View>

          <Text style={styles.noteText}>
            • No money will be deducted during your 7-day trial{'\n'}
            • This authorization allows automatic monthly billing{'\n'}
            • You can cancel anytime before trial ends{'\n'}
            • Secure payment processing by Razorpay{'\n'}
            • Your card details are encrypted and secure
          </Text>
        </Card>

        {/* Terms Agreement */}
        <Card variant="outlined" style={styles.termsCard}>
          <TouchableOpacity
            style={styles.termsRow}
            onPress={() => setAgreedToTerms(!agreedToTerms)}
          >
            <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
              {agreedToTerms && <CheckCircle size={16} color={colors.background.primary} />}
            </View>
            <Text style={styles.termsText}>
              I agree to the{' '}
              <Text style={styles.termsLink}>Terms of Service</Text>
              {' '}and{' '}
              <Text style={styles.termsLink}>Privacy Policy</Text>
              , and authorize automatic monthly billing after the trial period.
            </Text>
          </TouchableOpacity>
        </Card>

        {/* CTA */}
        <View style={styles.ctaSection}>
          <Button
            title={loading ? 'Setting Up...' : 'Authorize & Start Trial'}
            onPress={handleAuthorizeMandate}
            loading={loading}
            fullWidth
            size="lg"
            style={styles.primaryButton}
            disabled={!agreedToTerms}
          />

          <TouchableOpacity style={styles.skipButton} onPress={handleSkipForNow}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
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
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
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
  planCard: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  planSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  planPrice: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  trialBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: spacing.sm,
  },
  trialBadgeText: {
    ...typography.labelSm,
    color: colors.background.primary,
    fontWeight: '600',
  },
  authorizationCard: {
    marginBottom: spacing.lg,
  },
  authDetails: {
    gap: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    ...typography.body,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  detailValue: {
    ...typography.body,
    color: colors.text.muted,
    fontWeight: '500',
  },
  notesCard: {
    marginBottom: spacing.lg,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  noteTitle: {
    ...typography.body,
    color: colors.warning,
    fontWeight: '600',
  },
  noteText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    lineHeight: 18,
  },
  termsCard: {
    marginBottom: spacing['2xl'],
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.sage[300],
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xs / 2,
  },
  checkboxChecked: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  termsText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    flex: 1,
    lineHeight: 18,
  },
  termsLink: {
    ...typography.bodyXs,
    color: colors.sage[600],
    textDecorationLine: 'underline',
  },
  ctaSection: {
    alignItems: 'center',
  },
  primaryButton: {
    marginBottom: spacing.lg,
  },
  skipButton: {
    paddingVertical: spacing.sm,
  },
  skipText: {
    ...typography.body,
    color: colors.text.muted,
    textDecorationLine: 'underline',
  },
});
