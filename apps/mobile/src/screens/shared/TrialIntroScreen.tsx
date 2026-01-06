import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button, Card } from '../ui';
import { Check, Clock, Shield, Zap, TrendingUp, Users, Calendar, Store } from 'lucide-react-native';

export function TrialIntroScreen() {
  const navigation = useNavigation();

  // Calculate trial end date (7 days from now)
  const trialEndDate = new Date();
  trialEndDate.setDate(trialEndDate.getDate() + 7);
  const formattedEndDate = trialEndDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const trialBenefits = [
    {
      icon: <Users size={24} color={colors.sage[600]} />,
      title: 'Add Unlimited Clients',
      description: 'Manage your client database with ease'
    },
    {
      icon: <Calendar size={24} color={colors.sage[600]} />,
      title: 'Create & Schedule Classes',
      description: 'Plan your yoga sessions effortlessly'
    },
    {
      icon: <TrendingUp size={24} color={colors.sage[600]} />,
      title: 'Access Analytics',
      description: 'Track revenue, attendance, and growth'
    },
    {
      icon: <Shield size={24} color={colors.sage[600]} />,
      title: 'Collect Payments',
      description: 'Secure payment processing included'
    },
    {
      icon: <Zap size={24} color={colors.sage[600]} />,
      title: 'Priority Support',
      description: 'Get help when you need it most'
    },
    {
      icon: <Store size={24} color={colors.sage[600]} />,
      title: 'Store Integration',
      description: 'Sell merchandise and earn commissions'
    },
  ];

  const handleContinue = () => {
    // @ts-ignore
    navigation.navigate('TrialPlanSelection');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>🎉</Text>
          </View>
          <Text style={styles.title}>Start Your Free Trial</Text>
          <Text style={styles.subtitle}>7 days of full access to AstraYoga</Text>
        </View>

        {/* Trial Details */}
        <Card variant="elevated" style={styles.trialCard}>
          <View style={styles.trialHeader}>
            <Clock size={20} color={colors.sage[600]} />
            <Text style={styles.trialTitle}>7-Day Free Trial</Text>
          </View>
          <Text style={styles.trialDescription}>
            Experience all premium features risk-free. No credit card required upfront.
          </Text>

          <View style={styles.trialDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Trial ends:</Text>
              <Text style={styles.detailValue}>{formattedEndDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>No charges during trial</Text>
              <Text style={styles.detailNote}>(Billing starts after trial)</Text>
            </View>
          </View>
        </Card>

        {/* What's Included */}
        <View style={styles.benefitsSection}>
          <Text style={styles.sectionTitle}>Everything Included</Text>

          <View style={styles.benefitsGrid}>
            {trialBenefits.map((benefit, index) => (
              <View key={index} style={styles.benefitCard}>
                <View style={styles.benefitIcon}>
                  {benefit.icon}
                </View>
                <View style={styles.benefitContent}>
                  <Text style={styles.benefitTitle}>{benefit.title}</Text>
                  <Text style={styles.benefitDescription}>{benefit.description}</Text>
                </View>
                <View style={styles.checkIcon}>
                  <Check size={16} color={colors.success} />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Terms */}
        <Card variant="outlined" style={styles.termsCard}>
          <Text style={styles.termsTitle}>Trial Terms</Text>
          <Text style={styles.termsText}>
            • 7 days of full access to all features{'\n'}
            • No charges during trial period{'\n'}
            • Cancel anytime before trial ends{'\n'}
            • Billing starts automatically after trial{'\n'}
            • Secure payment authorization required
          </Text>
        </Card>

        {/* CTA */}
        <View style={styles.ctaSection}>
          <Button
            title="Choose Your Plan"
            onPress={handleContinue}
            fullWidth
            size="lg"
            style={styles.primaryButton}
          />
          <Text style={styles.disclaimer}>
            By continuing, you agree to start a 7-day free trial. You can cancel anytime.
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
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  icon: {
    fontSize: 40,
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
  },
  trialCard: {
    marginBottom: spacing['2xl'],
  },
  trialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  trialTitle: {
    ...typography.h4,
    color: colors.text.primary,
  },
  trialDescription: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.lg,
  },
  trialDetails: {
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    ...typography.body,
    color: colors.text.primary,
  },
  detailValue: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  detailNote: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontStyle: 'italic',
  },
  benefitsSection: {
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  benefitsGrid: {
    gap: spacing.md,
  },
  benefitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    padding: spacing.md,
    borderRadius: spacing.lg,
    gap: spacing.md,
  },
  benefitIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.sage[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs / 2,
  },
  benefitDescription: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.success + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  termsCard: {
    marginBottom: spacing['2xl'],
  },
  termsTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  termsText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    lineHeight: 18,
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
