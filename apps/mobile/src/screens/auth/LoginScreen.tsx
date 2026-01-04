import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Button, Input, Card } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { AuthStackParamList } from '../../navigation/types';
import { useBiometricAuth, useBiometricAvailability } from '../../hooks';
import { Fingerprint, ScanFace } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export function LoginScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [biometricLoading, setBiometricLoading] = useState(false);

  // Biometric authentication
  const { availability, isLoading: checkingBiometric } = useBiometricAvailability();
  const { isEnabled: biometricEnabled, authenticate: authenticateBiometric } = useBiometricAuth();

  // Try biometric login on mount if enabled
  useEffect(() => {
    if (!checkingBiometric && biometricEnabled && availability?.isAvailable) {
      // Auto-trigger biometric login (optional - can be removed if you want manual trigger)
      // handleBiometricLogin();
    }
  }, [checkingBiometric, biometricEnabled, availability?.isAvailable]);

  const handleBiometricLogin = async () => {
    if (!biometricEnabled || !availability?.isAvailable) {
      return;
    }

    setBiometricLoading(true);
    setError('');

    try {
      const credentials = await authenticateBiometric({
        promptMessage: 'Use biometric to login to AstraYoga',
      });

      if (credentials) {
        // Auto-login with stored credentials
        // First send OTP request
        const otpSent = await login(credentials.phone);
        if (otpSent) {
          // For biometric login, we can skip OTP verification
          // or use a stored token if available
          // For now, navigate to OTP screen but pre-fill phone
          navigation.navigate('OtpVerify', { phone: credentials.phone });
        } else {
          setError('Biometric login failed. Please try again.');
        }
      }
    } catch (err: any) {
      // User cancelled or authentication failed
      if (err.message?.includes('cancel') || err.message?.includes('User')) {
        // User cancelled - don't show error
        return;
      }
      setError('Biometric authentication failed. Please use phone number.');
    } finally {
      setBiometricLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const success = await login(phone);
      if (success) {
        navigation.navigate('OtpVerify', { phone });
      } else {
        setError('Failed to send OTP. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getBiometricIcon = () => {
    if (!availability?.types) return Fingerprint;
    
    if (availability.types.includes(1)) { // FACIAL_RECOGNITION
      return ScanFace;
    }
    return Fingerprint;
  };

  const getBiometricName = () => {
    if (!availability) return 'Biometric';
    return availability.types.includes(1) ? 'Face ID' : 'Touch ID';
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo & Branding */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>🧘</Text>
            </View>
            <Text style={styles.title}>AstraYoga</Text>
            <Text style={styles.subtitle}>Your wellness journey starts here</Text>
          </View>

          {/* Login Form */}
          <Card variant="elevated" style={styles.card}>
            <Text style={styles.cardTitle}>Welcome</Text>
            <Text style={styles.cardDescription}>
              Enter your phone number to continue
            </Text>

            <Input
              label="Phone Number"
              value={phone}
              onChangeText={(text) => {
                setPhone(text.replace(/[^0-9]/g, '').slice(0, 10));
                setError('');
              }}
              placeholder="9876543210"
              keyboardType="phone-pad"
              autoComplete="tel"
              error={error}
            />

            <Button
              title={loading ? 'Sending OTP...' : 'Continue'}
              onPress={handleLogin}
              loading={loading}
              fullWidth
              size="lg"
            />

            {/* Biometric Login */}
            {availability?.isAvailable && biometricEnabled && (
              <View style={styles.biometricContainer}>
                <View style={styles.divider}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>OR</Text>
                  <View style={styles.dividerLine} />
                </View>

                <TouchableOpacity
                  style={styles.biometricButton}
                  onPress={handleBiometricLogin}
                  disabled={biometricLoading || loading}
                  activeOpacity={0.7}
                >
                  {biometricLoading ? (
                    <ActivityIndicator size="small" color={colors.sage[600]} />
                  ) : (
                    <>
                      {React.createElement(getBiometricIcon(), {
                        size: 24,
                        color: colors.sage[600],
                      })}
                      <Text style={styles.biometricText}>
                        Login with {getBiometricName()}
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            )}

            {/* Test credentials hint */}
            <View style={styles.testHint}>
              <Text style={styles.testHintText}>Test Credentials:</Text>
              <Text style={styles.testCredential}>Client: 9876543210</Text>
              <Text style={styles.testCredential}>Instructor: 9876543211</Text>
              <Text style={styles.testCredential}>OTP: 123456</Text>
            </View>
          </Card>

          {/* Footer */}
          <Text style={styles.footer}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['3xl'],
    paddingBottom: spacing['2xl'],
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoText: {
    fontSize: 40,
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
  card: {
    marginBottom: spacing.xl,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  cardDescription: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.xl,
  },
  testHint: {
    marginTop: spacing.xl,
    padding: spacing.md,
    backgroundColor: colors.sage[50],
    borderRadius: spacing.md,
    borderWidth: 1,
    borderColor: colors.sage[200],
    borderStyle: 'dashed',
  },
  testHintText: {
    ...typography.labelSm,
    color: colors.sage[700],
    marginBottom: spacing.xs,
  },
  testCredential: {
    ...typography.bodySm,
    color: colors.sage[600],
  },
  footer: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: 'auto',
  },
  biometricContainer: {
    marginTop: spacing.lg,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border.light,
  },
  dividerText: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginHorizontal: spacing.md,
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.light,
    gap: spacing.sm,
  },
  biometricText: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
});

