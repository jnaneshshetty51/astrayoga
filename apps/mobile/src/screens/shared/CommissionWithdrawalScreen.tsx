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
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography } from '../../theme';
import { Card, Button, Input } from '../ui';
import { useAuth } from '../../contexts/AuthContext';
import { IndianRupee, Wallet, Banknote, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface WithdrawalRequest {
  amount: number;
  bankAccount: {
    accountNumber: string;
    ifscCode: string;
    accountHolderName: string;
  };
}

export function CommissionWithdrawalScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();

  // Mock commission balance - in real app, this would come from API
  const commissionBalance = 2500; // ₹2500 available
  const minimumWithdrawal = 500;

  const [withdrawalAmount, setWithdrawalAmount] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleWithdrawalRequest = async () => {
    const amount = parseFloat(withdrawalAmount);

    if (!amount || amount < minimumWithdrawal) {
      Alert.alert('Invalid Amount', `Minimum withdrawal amount is ₹${minimumWithdrawal}`);
      return;
    }

    if (amount > commissionBalance) {
      Alert.alert('Insufficient Balance', 'Withdrawal amount cannot exceed available commission balance');
      return;
    }

    if (!accountNumber || !ifscCode || !accountHolderName) {
      Alert.alert('Missing Information', 'Please fill in all bank account details');
      return;
    }

    // Validate IFSC code format
    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifscCode.toUpperCase())) {
      Alert.alert('Invalid IFSC Code', 'Please enter a valid IFSC code (e.g., SBIN0001234)');
      return;
    }

    setLoading(true);
    try {
      // TODO: Implement actual withdrawal API call
      Alert.alert(
        'Withdrawal Requested',
        `Your withdrawal request for ₹${amount} has been submitted. It will be processed within 3-5 business days.`,
        [
          {
            text: 'OK',
            onPress: () => {
              // @ts-ignore
              navigation.goBack();
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Request Failed', error.message || 'Failed to submit withdrawal request');
    } finally {
      setLoading(false);
    }
  };

  const recentWithdrawals = [
    {
      id: '1',
      amount: 1200,
      status: 'completed',
      date: '2024-01-15',
      reference: 'WD240115001',
    },
    {
      id: '2',
      amount: 800,
      status: 'processing',
      date: '2024-01-10',
      reference: 'WD240110002',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle size={16} color={colors.success} />;
      case 'processing':
        return <Clock size={16} color={colors.warning} />;
      case 'failed':
        return <AlertTriangle size={16} color={colors.error} />;
      default:
        return <Clock size={16} color={colors.text.muted} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return colors.success;
      case 'processing':
        return colors.warning;
      case 'failed':
        return colors.error;
      default:
        return colors.text.muted;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Commission Withdrawal</Text>
          <Text style={styles.subtitle}>Withdraw your store earnings</Text>
        </View>

        {/* Balance Card */}
        <Card variant="elevated" style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <Wallet size={24} color={colors.primary} />
            <Text style={styles.balanceLabel}>Available Balance</Text>
          </View>
          <Text style={styles.balanceAmount}>₹{commissionBalance.toLocaleString()}</Text>
          <Text style={styles.balanceNote}>
            Minimum withdrawal: ₹{minimumWithdrawal}
          </Text>
        </Card>

        {/* Withdrawal Form */}
        <Card variant="elevated" style={styles.formCard}>
          <Text style={styles.sectionTitle}>Request Withdrawal</Text>

          <Input
            label="Withdrawal Amount (₹)"
            value={withdrawalAmount}
            onChangeText={setWithdrawalAmount}
            placeholder="Enter amount"
            keyboardType="numeric"
            error={
              withdrawalAmount && parseFloat(withdrawalAmount) < minimumWithdrawal
                ? `Minimum ₹${minimumWithdrawal}`
                : withdrawalAmount && parseFloat(withdrawalAmount) > commissionBalance
                ? 'Amount exceeds available balance'
                : undefined
            }
          />

          <Input
            label="Account Holder Name"
            value={accountHolderName}
            onChangeText={setAccountHolderName}
            placeholder="Enter account holder name"
            autoCapitalize="words"
          />

          <Input
            label="Account Number"
            value={accountNumber}
            onChangeText={setAccountNumber}
            placeholder="Enter account number"
            keyboardType="numeric"
          />

          <Input
            label="IFSC Code"
            value={ifscCode}
            onChangeText={(text) => setIfscCode(text.toUpperCase())}
            placeholder="e.g., SBIN0001234"
            autoCapitalize="characters"
            maxLength={11}
          />

          <Button
            title={loading ? 'Submitting...' : 'Request Withdrawal'}
            onPress={handleWithdrawalRequest}
            fullWidth
            size="lg"
            style={styles.submitButton}
            disabled={
              loading ||
              !withdrawalAmount ||
              !accountNumber ||
              !ifscCode ||
              !accountHolderName ||
              parseFloat(withdrawalAmount) < minimumWithdrawal ||
              parseFloat(withdrawalAmount) > commissionBalance
            }
          />
        </Card>

        {/* Recent Withdrawals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Withdrawals</Text>

          {recentWithdrawals.map((withdrawal) => (
            <Card key={withdrawal.id} variant="outlined" style={styles.withdrawalCard}>
              <View style={styles.withdrawalHeader}>
                <View style={styles.withdrawalInfo}>
                  <Text style={styles.withdrawalAmount}>₹{withdrawal.amount}</Text>
                  <Text style={styles.withdrawalDate}>{withdrawal.date}</Text>
                </View>
                <View style={styles.statusContainer}>
                  {getStatusIcon(withdrawal.status)}
                  <Text style={[styles.statusText, { color: getStatusColor(withdrawal.status) }]}>
                    {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                  </Text>
                </View>
              </View>
              <Text style={styles.referenceText}>Ref: {withdrawal.reference}</Text>
            </Card>
          ))}

          {recentWithdrawals.length === 0 && (
            <Card variant="outlined" style={styles.emptyCard}>
              <Text style={styles.emptyText}>No withdrawal history yet</Text>
            </Card>
          )}
        </View>

        {/* Information */}
        <Card variant="outlined" style={styles.infoCard}>
          <Text style={styles.infoTitle}>Withdrawal Information</Text>
          <Text style={styles.infoText}>
            • Withdrawals are processed within 3-5 business days{'\n'}
            • Funds are transferred directly to your bank account{'\n'}
            • Processing fees may apply for amounts under ₹1000{'\n'}
            • Contact support if you need help with your withdrawal
          </Text>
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
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    marginBottom: spacing['2xl'],
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
  },
  balanceCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  balanceLabel: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
  },
  balanceAmount: {
    ...typography.h1,
    color: colors.primary,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  balanceNote: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  formCard: {
    marginBottom: spacing['2xl'],
  },
  section: {
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  submitButton: {
    marginTop: spacing.md,
  },
  withdrawalCard: {
    marginBottom: spacing.md,
  },
  withdrawalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  withdrawalInfo: {
    flex: 1,
  },
  withdrawalAmount: {
    ...typography.h4,
    color: colors.primary,
    fontWeight: '600',
  },
  withdrawalDate: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs / 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statusText: {
    ...typography.bodyXs,
    fontWeight: '500',
  },
  referenceText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontFamily: 'monospace',
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.text.muted,
  },
  infoCard: {
    marginBottom: spacing.xl,
  },
  infoTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  infoText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    lineHeight: 18,
  },
});
