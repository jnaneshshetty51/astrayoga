import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../theme';
import { Button } from './ui';
import { useAuth } from '../contexts/AuthContext';
import { SubscriptionStatus } from '../api/types';

interface FeatureGateProps {
  children: React.ReactNode;
  requiredStatus?: SubscriptionStatus[];
  fallback?: React.ReactNode;
  showUpgrade?: boolean;
  feature?: string;
}

export function FeatureGate({
  children,
  requiredStatus = ['TRIAL_ACTIVE', 'ACTIVE_PAID'],
  fallback,
  showUpgrade = true,
  feature = 'this feature'
}: FeatureGateProps) {
  const { user } = useAuth();
  const navigation = useNavigation();

  // If user has required subscription status, show children
  if (user?.subscriptionStatus && requiredStatus.includes(user.subscriptionStatus)) {
    return <>{children}</>;
  }

  // If custom fallback provided, use it
  if (fallback) {
    return <>{fallback}</>;
  }

  // Default locked state
  const handleUpgrade = () => {
    // @ts-ignore
    navigation.navigate('MembershipComparison');
  };

  const getMessage = () => {
    if (user?.subscriptionStatus === 'FREE') {
      return `Start your free trial to unlock ${feature}`;
    }
    return `Upgrade to unlock ${feature}`;
  };

  const getButtonText = () => {
    if (user?.subscriptionStatus === 'FREE') {
      return 'Start Free Trial';
    }
    return 'Upgrade Plan';
  };

  return (
    <View style={styles.lockedContainer}>
      <View style={styles.lockIcon}>
        <Text style={styles.lockText}>🔒</Text>
      </View>
      <Text style={styles.lockedTitle}>Feature Locked</Text>
      <Text style={styles.lockedMessage}>{getMessage()}</Text>

      {showUpgrade && (
        <Button
          title={getButtonText()}
          onPress={handleUpgrade}
          variant="primary"
          size="sm"
          style={styles.upgradeButton}
        />
      )}

      <Text style={styles.lockedNote}>
        Full access to all features with your subscription
      </Text>
    </View>
  );
}

// Higher-order component version for wrapping components
export function withFeatureGate<P extends object>(
  Component: React.ComponentType<P>,
  requiredStatus?: SubscriptionStatus[],
  options?: {
    showUpgrade?: boolean;
    feature?: string;
  }
) {
  return function FeatureGatedComponent(props: P) {
    return (
      <FeatureGate
        requiredStatus={requiredStatus}
        showUpgrade={options?.showUpgrade}
        feature={options?.feature}
      >
        <Component {...props} />
      </FeatureGate>
    );
  };
}

const styles = StyleSheet.create({
  lockedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background.secondary,
    borderRadius: spacing.lg,
    margin: spacing.md,
    minHeight: 200,
  },
  lockIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  lockText: {
    fontSize: 30,
  },
  lockedTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  lockedMessage: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  upgradeButton: {
    marginBottom: spacing.lg,
  },
  lockedNote: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    opacity: 0.7,
  },
});
