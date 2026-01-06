import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button } from '../ui';
import { CheckCircle, Sparkles, Calendar, ArrowRight } from 'lucide-react-native';
import { AuthService } from '../../api/services';
import { useAuth } from '../../contexts/AuthContext';

export function TrialStartedScreen() {
  const navigation = useNavigation();
  const { updateUser } = useAuth();
  const [trialEndDate, setTrialEndDate] = useState<Date>(new Date());

  useEffect(() => {
    const startTrialForUser = async () => {
      try {
        const response = await AuthService.startTrial();

        // Update user context with new subscription status
        updateUser({
          subscriptionStatus: 'TRIAL_ACTIVE',
          trialEndAt: response.trialEndAt,
        });

        // Set trial end date from response
        setTrialEndDate(new Date(response.trialEndAt));
      } catch (error) {
        console.error('Failed to start trial:', error);
        // Still show success UI even if API call fails (for now)
        const defaultEndDate = new Date();
        defaultEndDate.setDate(defaultEndDate.getDate() + 7);
        setTrialEndDate(defaultEndDate);
      }
    };

    startTrialForUser();
  }, [updateUser]);

  const nextBillingDate = new Date(trialEndDate);
  nextBillingDate.setDate(nextBillingDate.getDate() + 1);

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
          <Text style={styles.title}>🎉 Welcome to AstraYoga!</Text>
          <Text style={styles.subtitle}>Your 7-day free trial has started</Text>

          <View style={styles.trialInfo}>
            <View style={styles.infoRow}>
              <Calendar size={20} color={colors.text.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Trial ends on</Text>
                <Text style={styles.infoValue}>{formatDate(trialEndDate)}</Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <ArrowRight size={20} color={colors.text.primary} />
              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Next billing date</Text>
                <Text style={styles.infoValue}>{formatDate(nextBillingDate)}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Features Preview */}
        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>What you can do now:</Text>

          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Add unlimited clients</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Create and schedule classes</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Access analytics dashboard</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Collect payments securely</Text>
            </View>
            <View style={styles.featureItem}>
              <CheckCircle size={16} color={colors.success} />
              <Text style={styles.featureText}>Use store and earn commissions</Text>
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
            <Text style={styles.secondaryButtonText}>Explore Features</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Note */}
        <Text style={styles.footerNote}>
          No charges during trial • Cancel anytime • Full access to all features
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
  trialInfo: {
    backgroundColor: colors.success + '10',
    borderRadius: spacing.lg,
    padding: spacing.lg,
    width: '100%',
    gap: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginBottom: spacing.xs / 2,
  },
  infoValue: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
  },
  featuresContainer: {
    marginBottom: spacing['2xl'],
  },
  featuresTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.md,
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
