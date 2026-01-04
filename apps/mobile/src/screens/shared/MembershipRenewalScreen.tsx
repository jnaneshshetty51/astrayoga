import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button, Input } from '../../components/ui';
import {
  CheckCircle,
  Sparkles,
  CreditCard,
  Smartphone,
  Building2,
  Calendar,
  Gift,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useCurrentMembership, useMembershipPlans, useValidatePromoCode, calculateDiscount } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';
import { useNavigation } from '@react-navigation/native';
import { RazorpayPaymentService } from '../../services/paymentService';
import { useAuth } from '../../contexts/AuthContext';
import { ValidatePromoCodeResponse } from '../../api/types';
import { useScreenTracking, useAnalytics } from '../../hooks';
import { Analytics } from '../../services/analytics';

const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', icon: Smartphone },
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
  { id: 'netbanking', name: 'Net Banking', icon: Building2 },
];

export function MembershipRenewalScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const navigation = useNavigation();
  const { user } = useAuth();
  const analytics = useAnalytics();

  // Fetch data from API
  const { data: membershipData } = useCurrentMembership();
  const { data: plansData, isLoading: isLoadingPlans } = useMembershipPlans();

  const membership = membershipData;
  const plans = plansData || [];

  const [selectedPlanId, setSelectedPlanId] = useState<string>(plans[0]?.id || '');
  const [selectedPayment, setSelectedPayment] = useState<string>('upi');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoResponse, setPromoResponse] = useState<ValidatePromoCodeResponse | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const validatePromoMutation = useValidatePromoCode();

  // Calculate days remaining
  const daysRemaining = useMemo(() => {
    if (!membership?.endDate) return 0;
    const endDate = new Date(membership.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);
    const diffTime = endDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(0, diffDays);
  }, [membership?.endDate]);

  const selectedPlan = plans.find((p) => p.id === selectedPlanId);

  // Format currency
  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleApplyPromo = async () => {
    if (!promoCode.trim()) {
      Alert.alert('Error', 'Please enter a promo code');
      return;
    }

    if (!selectedPlan) {
      Alert.alert('Error', 'Please select a plan first');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      const response = await validatePromoMutation.mutateAsync({
        code: promoCode.trim(),
        planId: selectedPlan.id,
        amount: selectedPlan.price,
      });

      if (response.valid) {
        setPromoApplied(true);
        setPromoResponse(response);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        setPromoApplied(false);
        setPromoResponse(null);
        Alert.alert(
          'Invalid Promo Code',
          response.message || 'This promo code is not valid'
        );
      }
    } catch (error: any) {
      setPromoApplied(false);
      setPromoResponse(null);
      Alert.alert(
        'Validation Error',
        error.message || 'Failed to validate promo code. Please try again.'
      );
    }
  };

  const handleRemovePromo = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setPromoApplied(false);
    setPromoResponse(null);
    setPromoCode('');
  };

  const handleRenew = async () => {
    if (!selectedPlan) {
      Alert.alert('Error', 'Please select a plan');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsProcessingPayment(true);

    // Track payment initiation
    analytics.trackPayment('initiated', {
      paymentId: `pending-${Date.now()}`,
      amount: finalAmount,
      currency: 'INR',
      type: 'membership',
      paymentMethod: selectedPayment,
    });

    try {
      // Process payment through Razorpay
      const payment = await RazorpayPaymentService.processPayment(
        finalAmount,
        'membership',
        selectedPlan.id,
        selectedPayment as 'upi' | 'card' | 'netbanking',
        {
          name: user?.name,
          email: user?.email,
          contact: user?.phone,
        }
      );

      if (payment.status === 'completed') {
        // Track successful payment and renewal
        analytics.trackPayment('completed', {
          paymentId: payment.id,
          amount: finalAmount,
          currency: 'INR',
          type: 'membership',
          paymentMethod: selectedPayment,
        });

        analytics.trackMembershipRenewal({
          membershipId: membership?.id || 'new',
          planId: selectedPlan.id,
          amount: finalAmount,
        });

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert(
          'Payment Successful!',
          `Your ${selectedPlan.name} membership has been renewed.`,
          [
            {
              text: 'OK',
              onPress: () => navigation.goBack(),
            },
          ]
        );
      } else {
        throw new Error('Payment was not completed successfully');
      }
    } catch (error: any) {
      console.error('Payment error:', error);

      // Track payment failure
      analytics.trackPayment('failed', {
        paymentId: `failed-${Date.now()}`,
        amount: finalAmount,
        currency: 'INR',
        type: 'membership',
        paymentMethod: selectedPayment,
      });

      // Track error
      analytics.trackError(error, {
        screenName: 'MembershipRenewal',
        action: 'payment_processing',
      });

      // Handle specific error cases
      if (error.message?.includes('cancelled') || error.message?.includes('Payment was cancelled')) {
        Alert.alert('Payment Cancelled', 'Payment was cancelled. You can try again when ready.');
      } else if (error.message?.includes('Network')) {
        Alert.alert(
          'Network Error',
          'Please check your internet connection and try again.'
        );
      } else {
        Alert.alert(
          'Payment Failed',
          error.message || 'Could not process payment. Please try again.'
        );
      }
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const discountAmount = useMemo(() => {
    if (!selectedPlan || !promoApplied || !promoResponse) return 0;
    return calculateDiscount(selectedPlan.price, promoResponse);
  }, [selectedPlan, promoApplied, promoResponse]);

  const finalAmount = useMemo(() => {
    if (!selectedPlan) return 0;
    return Math.max(0, selectedPlan.price - discountAmount);
  }, [selectedPlan, discountAmount]);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Current Plan */}
        {membership && (
          <Card variant="outlined" style={styles.currentPlanCard}>
            <View style={styles.currentPlanHeader}>
              <View>
                <Text style={styles.currentPlanLabel}>Current Plan</Text>
                <Text style={styles.currentPlanName}>{membership.plan.name}</Text>
              </View>
              <Badge
                label={`${daysRemaining} ${daysRemaining === 1 ? 'day' : 'days'} left`}
                variant={daysRemaining <= 7 ? 'warning' : 'sage'}
              />
            </View>
            <View style={styles.expiryRow}>
              <Calendar size={16} color={colors.text.muted} />
              <Text style={styles.expiryText}>
                Expires on {formatDate(membership.endDate)}
              </Text>
            </View>
          </Card>
        )}

        {/* Plan Selection */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Choose a Plan</Text>
        </View>

        {isLoadingPlans ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading plans...</Text>
          </View>
        ) : plans.length > 0 ? (
          plans.map((plan: any) => (
            <TouchableOpacity
              key={plan.id}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedPlanId(plan.id);
              }}
            >
              <Card
                variant={selectedPlanId === plan.id ? 'elevated' : 'outlined'}
                style={[
                  styles.planCard,
                  selectedPlanId === plan.id && styles.planCardSelected,
                ]}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Sparkles size={12} color={colors.terracotta[500]} />
                    <Text style={styles.popularText}>Most Popular</Text>
                  </View>
                )}
                {plan.savings && (
                  <View style={styles.savingsBadge}>
                    <Text style={styles.savingsText}>Save {plan.savings}</Text>
                  </View>
                )}

                <View style={styles.planHeader}>
                  <View
                    style={[
                      styles.radioOuter,
                      selectedPlanId === plan.id && styles.radioOuterSelected,
                    ]}
                  >
                    {selectedPlanId === plan.id && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                  <View style={styles.planInfo}>
                    <Text style={styles.planName}>{plan.name}</Text>
                    <View style={styles.planPriceRow}>
                      <Text style={styles.planPrice}>
                        {formatCurrency(plan.price)}
                      </Text>
                      <Text style={styles.planPeriod}>/{plan.durationLabel}</Text>
                    </View>
                    {plan.description && (
                      <Text style={styles.planDescription}>{plan.description}</Text>
                    )}
                  </View>
                </View>

                {selectedPlanId === plan.id && (
                  <View style={styles.planFeatures}>
                    {plan.features.map((feature: string, index: number) => (
                      <View key={index} style={styles.featureRow}>
                        <CheckCircle size={14} color={colors.sage[500]} />
                        <Text style={styles.featureText}>{feature}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </Card>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No plans available</Text>
          </View>
        )}

        {/* Promo Code */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Have a Promo Code?</Text>
        </View>

        <Card variant="outlined" style={styles.promoCard}>
          <View style={styles.promoRow}>
            <Gift size={20} color={colors.sage[600]} />
            {promoApplied && promoResponse ? (
              <>
                <View style={styles.promoAppliedContainer}>
                  <View>
                    <Text style={styles.promoAppliedText}>
                      {promoResponse.code} Applied!
                    </Text>
                    {promoResponse.description && (
                      <Text style={styles.promoDescription}>
                        {promoResponse.description}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity onPress={handleRemovePromo}>
                    <Text style={styles.removePromoText}>Remove</Text>
                  </TouchableOpacity>
                </View>
                <Badge
                  label={`-${formatCurrency(discountAmount)}`}
                  variant="success"
                  size="sm"
                />
              </>
            ) : (
              <>
                <Input
                  value={promoCode}
                  onChangeText={setPromoCode}
                  placeholder="Enter promo code"
                  containerStyle={styles.promoInput}
                  inputStyle={styles.promoInputText}
                  autoCapitalize="characters"
                  editable={!validatePromoMutation.isPending}
                />
                <Button
                  title={validatePromoMutation.isPending ? '...' : 'Apply'}
                  variant="outline"
                  size="sm"
                  onPress={handleApplyPromo}
                  disabled={!promoCode.trim() || validatePromoMutation.isPending}
                  loading={validatePromoMutation.isPending}
                />
              </>
            )}
          </View>
          {promoResponse && promoResponse.message && promoApplied && (
            <Text style={styles.promoMessage}>{promoResponse.message}</Text>
          )}
        </Card>

        {/* Payment Method */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
        </View>

        <View style={styles.paymentMethods}>
          {PAYMENT_METHODS.map((method) => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPayment === method.id && styles.paymentMethodSelected,
              ]}
              onPress={() => setSelectedPayment(method.id)}
            >
              <method.icon
                size={24}
                color={
                  selectedPayment === method.id
                    ? colors.sage[600]
                    : colors.text.muted
                }
              />
              <Text
                style={[
                  styles.paymentMethodText,
                  selectedPayment === method.id &&
                  styles.paymentMethodTextSelected,
                ]}
              >
                {method.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
        </View>

        <Card variant="outlined" style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>{selectedPlan?.name || 'Select a plan'}</Text>
            <Text style={styles.summaryValue}>
              {selectedPlan ? formatCurrency(selectedPlan.price) : '₹0'}
            </Text>
          </View>
          {promoApplied && discountAmount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={[styles.summaryLabel, styles.discountLabel]}>
                Promo Discount {promoResponse?.discount?.type === 'percentage' && `(${promoResponse.discount.value}%)`}
              </Text>
              <Text style={[styles.summaryValue, styles.discountValue]}>
                -{formatCurrency(discountAmount)}
              </Text>
            </View>
          )}
          <View style={[styles.summaryRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>
              {formatCurrency(finalAmount)}
            </Text>
          </View>
        </Card>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomCTA}>
        <Button
          title={isProcessingPayment ? 'Processing Payment...' : `Pay ${formatCurrency(finalAmount)}`}
          variant="primary"
          size="lg"
          fullWidth
          onPress={handleRenew}
          loading={isProcessingPayment}
          disabled={!selectedPlan || isProcessingPayment}
        />
        <Text style={styles.secureText}>🔒 Secure payment powered by Razorpay</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['2xl'],
  },
  currentPlanCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  currentPlanHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  currentPlanLabel: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  currentPlanName: {
    ...typography.h4,
    color: colors.text.primary,
  },
  expiryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  expiryText: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text.secondary,
  },
  planCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
    position: 'relative',
  },
  planCardSelected: {
    borderColor: colors.sage[500],
    borderWidth: 2,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.terracotta[200],
  },
  popularText: {
    ...typography.labelSm,
    color: colors.terracotta[500],
  },
  savingsBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.success.light,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  savingsText: {
    ...typography.labelSm,
    color: colors.success.dark,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border.default,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  radioOuterSelected: {
    borderColor: colors.sage[500],
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.sage[500],
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  planPriceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  planPrice: {
    ...typography.h4,
    color: colors.sage[600],
  },
  planPeriod: {
    ...typography.body,
    color: colors.text.muted,
  },
  planFeatures: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  featureText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  promoCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  promoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  promoInput: {
    flex: 1,
  },
  promoPlaceholder: {
    ...typography.body,
    color: colors.text.muted,
  },
  promoAppliedText: {
    color: colors.success.main,
    fontWeight: '500',
  },
  paymentMethods: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  paymentMethod: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  paymentMethodSelected: {
    borderColor: colors.sage[500],
    backgroundColor: colors.sage[50],
  },
  paymentMethodText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  paymentMethodTextSelected: {
    color: colors.sage[700],
    fontWeight: '500',
  },
  summaryCard: {
    padding: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  summaryLabel: {
    ...typography.body,
    color: colors.text.secondary,
  },
  summaryValue: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
  },
  discountLabel: {
    color: colors.success.main,
  },
  discountValue: {
    color: colors.success.main,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    paddingTop: spacing.md,
    marginTop: spacing.sm,
    marginBottom: 0,
  },
  totalLabel: {
    ...typography.h5,
    color: colors.text.primary,
  },
  totalValue: {
    ...typography.h4,
    color: colors.sage[600],
  },
  bottomCTA: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    backgroundColor: colors.background.secondary,
  },
  secureText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyText: {
    ...typography.body,
    color: colors.text.muted,
  },
  planDescription: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  promoAppliedContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  removePromoText: {
    ...typography.bodySm,
    color: colors.error.main,
    fontWeight: '500',
  },
  promoInputText: {
    textTransform: 'uppercase',
  },
  promoMessage: {
    ...typography.bodySm,
    color: colors.success.main,
    marginTop: spacing.sm,
    fontWeight: '500',
  },
  promoDescription: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
});

