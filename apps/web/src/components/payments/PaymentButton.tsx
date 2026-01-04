'use client'

import { useState } from 'react';
import { Button } from '@/components/ui';
import { useInitiatePayment, useVerifyPayment } from '@/hooks/usePayments';
import { initiateRazorpayPayment, formatAmountToPaise } from '@/lib/payments/razorpay';
import type { InitiatePaymentRequest } from '@/lib/api/types';
import { Shield, Loader2 } from 'lucide-react';

interface PaymentButtonProps {
  amount: number;
  membershipPlanId?: string;
  membershipId?: string;
  promoCode?: string;
  description?: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  children?: React.ReactNode;
}

export function PaymentButton({
  amount,
  membershipPlanId,
  membershipId,
  promoCode,
  description = 'Payment',
  onSuccess,
  onError,
  className,
  variant = 'primary',
  children,
}: PaymentButtonProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const initiatePayment = useInitiatePayment();
  const verifyPayment = useVerifyPayment();

  const handlePayment = async () => {
    try {
      setIsProcessing(true);

      // Step 1: Initiate payment on backend
      const paymentRequest: InitiatePaymentRequest = {
        amount,
        membershipPlanId,
        membershipId,
        promoCode,
      };

      const paymentData = await initiatePayment.mutateAsync(paymentRequest);

      // Step 2: Open Razorpay checkout
      await initiateRazorpayPayment({
        key: paymentData.key,
        amount: formatAmountToPaise(paymentData.amount),
        currency: paymentData.currency,
        name: 'AstraYoga',
        description: description,
        order_id: paymentData.orderId,
        prefill: {
          // You can get user details from auth context
          // name: user?.name,
          // email: user?.email,
          // contact: user?.phone,
        },
        handler: async (response) => {
          try {
            // Step 3: Verify payment on backend
            await verifyPayment.mutateAsync({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            // Payment successful
            if (onSuccess) {
              onSuccess();
            } else {
              alert('Payment successful!');
            }
          } catch (error: any) {
            console.error('Payment verification failed:', error);
            if (onError) {
              onError(error);
            } else {
              alert(error.message || 'Payment verification failed');
            }
          } finally {
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
          },
        },
      });
    } catch (error: any) {
      console.error('Payment initiation failed:', error);
      setIsProcessing(false);
      if (onError) {
        onError(error);
      } else {
        alert(error.message || 'Failed to initiate payment');
      }
    }
  };

  return (
    <Button
      variant={variant}
      onClick={handlePayment}
      disabled={isProcessing || initiatePayment.isPending || verifyPayment.isPending}
      className={className}
    >
      {isProcessing || initiatePayment.isPending || verifyPayment.isPending ? (
        <>
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Processing...
        </>
      ) : (
        <>
          <Shield className="h-4 w-4 mr-2" />
          {children || `Pay ₹${amount.toLocaleString('en-IN')}`}
        </>
      )}
    </Button>
  );
}

