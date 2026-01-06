import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../theme';
import { Button } from './ui';
import { useAuth } from '../contexts/AuthContext';

export function TrialBanner() {
  const { user } = useAuth();
  const navigation = useNavigation();

  // Only show for FREE or TRIAL_ACTIVE users
  if (user?.subscriptionStatus !== 'FREE' && user?.subscriptionStatus !== 'TRIAL_ACTIVE') {
    return null;
  }

  const isTrialActive = user?.subscriptionStatus === 'TRIAL_ACTIVE';

  // Calculate days remaining for trial users
  let daysRemaining = 7;
  if (isTrialActive && user?.trialEndAt) {
    const trialEnd = new Date(user.trialEndAt);
    const now = new Date();
    const diffTime = trialEnd.getTime() - now.getTime();
    daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    daysRemaining = Math.max(0, daysRemaining); // Don't show negative days
  }

  const handleStartTrial = () => {
    // @ts-ignore
    navigation.navigate('TrialIntro');
  };

  const handleUpgradeNow = () => {
    // @ts-ignore
    navigation.navigate('MembershipComparison');
  };

  if (!isTrialActive) {
    // FREE user banner
    return (
      <View style={styles.banner}>
        <View style={styles.content}>
          <View style={styles.textContainer}>
            <Text style={styles.title}>🚀 Start Your Free Trial</Text>
            <Text style={styles.subtitle}>
              Get 7 days of full access to all AstraYoga features
            </Text>
          </View>

          <Button
            title="Start Trial"
            onPress={handleStartTrial}
            variant="primary"
            size="sm"
            style={styles.button}
          />
        </View>

        <TouchableOpacity style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // TRIAL_ACTIVE user banner
  const urgencyColor = daysRemaining <= 2 ? colors.error : daysRemaining <= 4 ? colors.warning : colors.info;

  return (
    <View style={[styles.banner, { backgroundColor: urgencyColor + '15', borderColor: urgencyColor }]}>
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: urgencyColor }]}>
            ⏰ {daysRemaining} day{daysRemaining !== 1 ? 's' : ''} remaining
          </Text>
          <Text style={styles.subtitle}>
            Your free trial ends soon. Upgrade now to continue using AstraYoga.
          </Text>
        </View>

        <Button
          title="Upgrade Now"
          onPress={handleUpgradeNow}
          variant="primary"
          size="sm"
          style={[styles.button, { backgroundColor: urgencyColor, borderColor: urgencyColor }]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.sage[500],
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    borderRadius: spacing.lg,
    shadowColor: colors.sage[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  title: {
    ...typography.body,
    color: colors.background.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyXs,
    color: colors.background.primary,
    opacity: 0.9,
    lineHeight: 16,
  },
  button: {
    backgroundColor: colors.background.primary,
    borderColor: colors.background.primary,
  },
  closeButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  closeText: {
    ...typography.body,
    color: colors.background.primary,
    fontSize: 16,
    opacity: 0.7,
  },
});
