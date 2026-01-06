import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Button } from '../../components/ui';
import { AuthService } from '../../api/services';

interface RouteParams {
  phone: string;
  email?: string;
}

export function OtpVerifyScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { phone, email } = route.params as RouteParams;

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(30);

  const otpInputsRef = useRef<(TouchableOpacity | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return; // Only allow single digit

    const newOtp = otp.split('');
    newOtp[index] = value;
    const updatedOtp = newOtp.join('');
    setOtp(updatedOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }

    // Auto-submit when all digits entered
    if (updatedOtp.length === 6) {
      handleVerifyOtp(updatedOtp);
    }
  };

  const handleVerifyOtp = async (otpCode?: string) => {
    const codeToVerify = otpCode || otp;
    if (codeToVerify.length !== 6) {
      Alert.alert('Invalid OTP', 'Please enter a 6-digit OTP code.');
      return;
    }

    setLoading(true);
    try {
      await AuthService.verifyOtp({
        phone,
        otp: codeToVerify,
      });

      Alert.alert(
        'Success!',
        'You have been logged in successfully.',
        [
          {
            text: 'Continue',
            onPress: () => {
              // Navigation handled by AuthContext
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Verification Failed', error.message || 'Invalid OTP. Please try again.');
      setOtp('');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0) return;

    setResendLoading(true);
    try {
      // TODO: Implement resend OTP API call
      Alert.alert('OTP Sent', 'A new OTP has been sent to your phone.');
      setCountdown(30);
    } catch (error: any) {
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const handleBack = () => {
    // @ts-ignore
    navigation.goBack();
  };

  const renderOtpInput = (index: number) => {
    const digit = otp[index] || '';

    return (
      <TouchableOpacity
        key={index}
        ref={(ref) => (otpInputsRef.current[index] = ref)}
        style={[styles.otpInput, digit && styles.otpInputFilled]}
        onPress={() => {
          // Focus handling for mobile
        }}
      >
        <Text style={[styles.otpDigit, digit && styles.otpDigitFilled]}>
          {digit}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Verify Your Phone</Text>
          <Text style={styles.subtitle}>
            We've sent a 6-digit code to{'\n'}
            <Text style={styles.phoneNumber}>{phone}</Text>
          </Text>
        </View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <View style={styles.otpInputs}>
            {[0, 1, 2, 3, 4, 5].map(renderOtpInput)}
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <Button
            title={loading ? 'Verifying...' : 'Verify OTP'}
            onPress={() => handleVerifyOtp()}
            loading={loading}
            fullWidth
            size="lg"
            style={styles.verifyButton}
            disabled={otp.length !== 6}
          />

          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive the code? </Text>
            <TouchableOpacity
              onPress={handleResendOtp}
              disabled={countdown > 0 || resendLoading}
            >
              <Text
                style={[
                  styles.resendLink,
                  (countdown > 0 || resendLoading) && styles.resendLinkDisabled,
                ]}
              >
                {resendLoading
                  ? 'Sending...'
                  : countdown > 0
                  ? `Resend in ${countdown}s`
                  : 'Resend OTP'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Help */}
        <View style={styles.helpContainer}>
          <Text style={styles.helpText}>
            Having trouble?{' '}
            <Text style={styles.helpLink}>Contact Support</Text>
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
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  backButton: {
    paddingVertical: spacing.sm,
  },
  backText: {
    ...typography.body,
    color: colors.sage[600],
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    justifyContent: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 24,
  },
  phoneNumber: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  otpContainer: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  otpInputs: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.sage[200],
    backgroundColor: colors.background.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpInputFilled: {
    borderColor: colors.sage[500],
    backgroundColor: colors.sage[50],
  },
  otpDigit: {
    ...typography.h3,
    color: colors.text.muted,
  },
  otpDigitFilled: {
    color: colors.sage[700],
  },
  actionsContainer: {
    marginBottom: spacing['2xl'],
  },
  verifyButton: {
    marginBottom: spacing.xl,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  resendText: {
    ...typography.body,
    color: colors.text.muted,
  },
  resendLink: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  resendLinkDisabled: {
    color: colors.text.muted,
    textDecorationLine: 'none',
  },
  helpContainer: {
    alignItems: 'center',
  },
  helpText: {
    ...typography.body,
    color: colors.text.muted,
  },
  helpLink: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
});
