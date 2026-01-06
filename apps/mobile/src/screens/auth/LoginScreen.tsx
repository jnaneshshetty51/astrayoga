import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button, Input, Card } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { AuthService } from '../../api/services';

export function LoginScreen() {
  const { login } = useAuth();
  const navigation = useNavigation();
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otpLoading, setOtpLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (loginMethod === 'email') {
      if (!email || !password) {
        setError('Please enter both email and password');
        return;
      }
    } else {
      if (!phone) {
        setError('Please enter your phone number');
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      if (loginMethod === 'email') {
        const success = await login(email, password);
        if (!success) {
          setError('Invalid email or password. Please try again.');
        }
      } else {
        // Navigate to OTP verification screen
        // @ts-ignore
        navigation.navigate('OtpVerify', { phone, email });
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!phone) {
      setError('Please enter your phone number');
      return;
    }

    setOtpLoading(true);
    setError('');

    try {
      await AuthService.sendOtp({ phone });
      // @ts-ignore
      navigation.navigate('OtpVerify', { phone });
    } catch (err: any) {
      setError(err.message || 'Failed to send OTP. Please try again.');
    } finally {
      setOtpLoading(false);
    }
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
            <Text style={styles.cardTitle}>Welcome Back</Text>
            <Text style={styles.cardDescription}>
              Sign in to your account
            </Text>

            {/* Login Method Tabs */}
            <View style={styles.methodTabs}>
              <TouchableOpacity
                style={[styles.methodTab, loginMethod === 'email' && styles.methodTabActive]}
                onPress={() => {
                  setLoginMethod('email');
                  setError('');
                  setPhone('');
                }}
              >
                <Text style={[styles.methodTabText, loginMethod === 'email' && styles.methodTabTextActive]}>
                  Email
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.methodTab, loginMethod === 'phone' && styles.methodTabActive]}
                onPress={() => {
                  setLoginMethod('phone');
                  setError('');
                  setEmail('');
                  setPassword('');
                }}
              >
                <Text style={[styles.methodTabText, loginMethod === 'phone' && styles.methodTabTextActive]}>
                  Phone
                </Text>
              </TouchableOpacity>
            </View>

            {/* Email Login Fields */}
            {loginMethod === 'email' && (
              <>
                <Input
                  label="Email Address"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setError('');
                  }}
                  placeholder="your@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  error={error}
                />

                <Input
                  label="Password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setError('');
                  }}
                  placeholder="••••••••"
                  secureTextEntry
                  autoComplete="password"
                />

                <Button
                  title={loading ? 'Signing in...' : 'Sign In'}
                  onPress={handleLogin}
                  loading={loading}
                  fullWidth
                  size="lg"
                  style={styles.loginButton}
                />
              </>
            )}

            {/* Phone Login Fields */}
            {loginMethod === 'phone' && (
              <>
                <Input
                  label="Phone Number"
                  value={phone}
                  onChangeText={(text) => {
                    setPhone(text);
                    setError('');
                  }}
                  placeholder="Enter 10-digit phone number"
                  keyboardType="phone-pad"
                  maxLength={10}
                  error={error}
                />

                <Button
                  title={otpLoading ? 'Sending OTP...' : 'Send OTP'}
                  onPress={handleSendOtp}
                  loading={otpLoading}
                  fullWidth
                  size="lg"
                  style={styles.loginButton}
                />

                <Text style={styles.otpNote}>
                  We'll send a 6-digit code to verify your phone number
                </Text>
              </>
            )}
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
  loginButton: {
    marginTop: spacing.md,
  },
  methodTabs: {
    flexDirection: 'row',
    backgroundColor: colors.sage[50],
    borderRadius: spacing.lg,
    padding: spacing.xs,
    marginBottom: spacing.xl,
  },
  methodTab: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: spacing.md,
    alignItems: 'center',
  },
  methodTabActive: {
    backgroundColor: colors.background.primary,
    shadowColor: colors.sage[200],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  methodTabText: {
    ...typography.body,
    color: colors.text.muted,
    fontWeight: '500',
  },
  methodTabTextActive: {
    color: colors.sage[700],
    fontWeight: '600',
  },
  otpNote: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.md,
    lineHeight: 18,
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
});

