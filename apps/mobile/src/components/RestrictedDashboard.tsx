import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../theme';
import { Button, Card } from './ui';
import { useAuth } from '../contexts/AuthContext';
import { AlertTriangle, CreditCard, RefreshCw, Phone, Mail } from 'lucide-react';

interface RestrictedDashboardProps {
  restrictionType: 'payment_failed' | 'subscription_cancelled';
}

export function RestrictedDashboard({ restrictionType }: RestrictedDashboardProps) {
  const navigation = useNavigation();
  const { user } = useAuth();

  const handleFixPayment = () => {
    // @ts-ignore
    navigation.navigate('SubscriptionManagement');
  };

  const handleContactSupport = () => {
    // @ts-ignore
    navigation.navigate('HelpSupport');
  };

  const handleRetryPayment = () => {
    // @ts-ignore
    navigation.navigate('MandateAuthorization', {
      plan: {
        id: 'retry',
        name: 'Payment Retry',
        price: 0,
        interval: 'month'
      },
      isRetry: true
    });
  };

  const getRestrictionContent = () => {
    if (restrictionType === 'payment_failed') {
      return {
        icon: <CreditCard size={48} color={colors.error} />,
        title: 'Payment Required',
        subtitle: 'Your recent payment was unsuccessful',
        message: 'To continue using AstraYoga, please update your payment method or retry the payment.',
        primaryAction: 'Update Payment Method',
        secondaryAction: 'Retry Payment',
        onPrimary: handleFixPayment,
        onSecondary: handleRetryPayment,
      };
    } else {
      return {
        icon: <RefreshCw size={48} color={colors.warning} />,
        title: 'Subscription Paused',
        subtitle: 'Your subscription has been cancelled',
        message: 'Reactivate your subscription to regain access to all features and continue managing your studio.',
        primaryAction: 'Reactivate Subscription',
        secondaryAction: 'Contact Support',
        onPrimary: handleFixPayment,
        onSecondary: handleContactSupport,
      };
    }
  };

  const content = getRestrictionContent();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.error} />

      <View style={styles.header}>
        <View style={styles.warningBar}>
          <AlertTriangle size={20} color={colors.background.primary} />
          <Text style={styles.warningText}>
            {restrictionType === 'payment_failed' ? 'Payment Issue' : 'Subscription Paused'}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Main Restriction Notice */}
        <View style={styles.mainContent}>
          <View style={styles.iconContainer}>
            {content.icon}
          </View>

          <Text style={styles.title}>{content.title}</Text>
          <Text style={styles.subtitle}>{content.subtitle}</Text>
          <Text style={styles.message}>{content.message}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <Button
            title={content.primaryAction}
            onPress={content.onPrimary}
            fullWidth
            size="lg"
            style={styles.primaryButton}
          />

          <Button
            title={content.secondaryAction}
            onPress={content.onSecondary}
            variant="outline"
            fullWidth
            size="lg"
            style={styles.secondaryButton}
          />
        </View>

        {/* Limited Access Notice */}
        <Card variant="outlined" style={styles.limitedAccessCard}>
          <Text style={styles.limitedAccessTitle}>Limited Access Active</Text>
          <Text style={styles.limitedAccessText}>
            While your account is restricted, you can still:
          </Text>

          <View style={styles.accessList}>
            <View style={styles.accessItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.accessText}>View your profile and settings</Text>
            </View>
            <View style={styles.accessItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.accessText}>Contact customer support</Text>
            </View>
            <View style={styles.accessItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.accessText}>Access billing and subscription information</Text>
            </View>
          </View>
        </Card>

        {/* Contact Information */}
        <Card variant="outlined" style={styles.contactCard}>
          <Text style={styles.contactTitle}>Need Help?</Text>
          <Text style={styles.contactText}>
            Our support team is here to assist you with any payment or subscription issues.
          </Text>

          <View style={styles.contactMethods}>
            <TouchableOpacity style={styles.contactMethod} onPress={handleContactSupport}>
              <Phone size={20} color={colors.sage[600]} />
              <Text style={styles.contactMethodText}>Call Support</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactMethod} onPress={handleContactSupport}>
              <Mail size={20} color={colors.sage[600]} />
              <Text style={styles.contactMethodText}>Email Support</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    backgroundColor: colors.error,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  warningBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  warningText: {
    ...typography.body,
    color: colors.background.primary,
    fontWeight: '600',
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  mainContent: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginBottom: spacing.lg,
    fontWeight: '500',
  },
  message: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 22,
  },
  actionsContainer: {
    marginBottom: spacing['2xl'],
  },
  primaryButton: {
    marginBottom: spacing.md,
  },
  secondaryButton: {
    borderColor: colors.border.light,
  },
  limitedAccessCard: {
    marginBottom: spacing.lg,
  },
  limitedAccessTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  limitedAccessText: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.md,
  },
  accessList: {
    gap: spacing.sm,
  },
  accessItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  bullet: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    marginTop: spacing.xs / 2,
  },
  accessText: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
    lineHeight: 20,
  },
  contactCard: {
    marginBottom: spacing.xl,
  },
  contactTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  contactText: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.lg,
  },
  contactMethods: {
    flexDirection: 'row',
    gap: spacing.xl,
  },
  contactMethod: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  contactMethodText: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '500',
  },
});
