import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button } from '../../components/ui';

export function WelcomeScreen() {
  const navigation = useNavigation();

  const handleStartFreeTrial = () => {
    // @ts-ignore
    navigation.navigate('Signup');
  };

  const handleSignIn = () => {
    // @ts-ignore
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <View style={styles.content}>
        {/* Logo & Branding */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>🧘</Text>
          </View>
          <Text style={styles.title}>AstraYoga</Text>
          <Text style={styles.subtitle}>Your wellness journey starts here</Text>
        </View>

        {/* Main content */}
        <View style={styles.mainContent}>
          <Text style={styles.welcomeTitle}>Welcome to AstraYoga</Text>
          <Text style={styles.description}>
            Transform your yoga studio management with our comprehensive platform designed for wellness businesses.
          </Text>
        </View>

        {/* Action buttons */}
        <View style={styles.buttonContainer}>
          <Button
            title="Start Free Trial"
            onPress={handleStartFreeTrial}
            variant="primary"
            fullWidth
            size="lg"
            style={styles.primaryButton}
          />

          <Button
            title="Sign In"
            onPress={handleSignIn}
            variant="secondary"
            fullWidth
            size="lg"
            style={styles.secondaryButton}
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By continuing, you agree to our{' '}
            <Text style={styles.linkText}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.linkText}>Privacy Policy</Text>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
    paddingBottom: spacing['2xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing['4xl'],
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoText: {
    fontSize: 50,
  },
  title: {
    ...typography.h2,
    color: colors.sage[700],
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing['4xl'],
  },
  welcomeTitle: {
    ...typography.h3,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  description: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 300,
  },
  buttonContainer: {
    marginBottom: spacing['3xl'],
  },
  primaryButton: {
    marginBottom: spacing.lg,
  },
  secondaryButton: {
    borderColor: colors.sage[300],
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    ...typography.bodyXs,
    color: colors.sage[600],
    textDecorationLine: 'underline',
  },
});
