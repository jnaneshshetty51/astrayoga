// Razorpay Checkout
// Note: For Expo managed workflow, you may need to use Expo Development Build
// or configure native modules properly
let RazorpayCheckout: any;

try {
  RazorpayCheckout = require('react-native-razorpay').default;
} catch (error) {
  // Fallback for development/mock mode
  console.warn('Razorpay SDK not available. Using mock payment flow.');
  RazorpayCheckout = null;
}

import { PaymentService as ApiPaymentService } from '../api/services/payment';
import { InitiatePaymentRequest, Payment } from '../api/types';

// Razorpay Configuration
// TODO: Move these to environment variables
const RAZORPAY_KEY_ID = process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_YOUR_KEY_ID';

export interface RazorpayOptions {
  description: string;
  image?: string;
  currency: string;
  key: string;
  amount: number; // Amount in paise (multiply by 100)
  name: string;
  prefill?: {
    email?: string;
    contact?: string;
    name?: string;
  };
  theme?: {
    color?: string;
  };
  order_id?: string; // For server-side order creation
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  orderId?: string;
  razorpayPaymentId?: string;
  razorpayOrderId?: string;
  razorpaySignature?: string;
  error?: {
    code?: string;
    description?: string;
    source?: string;
    step?: string;
    reason?: string;
    metadata?: any;
  };
}

/**
 * Razorpay Payment Service for handling Razorpay payments
 */
export const RazorpayPaymentService = {
  /**
   * Open Razorpay checkout
   */
  async openCheckout(options: RazorpayOptions): Promise<PaymentResult> {
    if (!RazorpayCheckout) {
      throw new Error(
        'Razorpay SDK is not available. Please ensure native modules are properly configured.'
      );
    }

    try {
      const response = await RazorpayCheckout.open(options);

      return {
        success: true,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpayOrderId: response.razorpay_order_id,
        razorpaySignature: response.razorpay_signature,
      };
    } catch (error: any) {
      // Razorpay error handling
      if (error.code === 'BAD_REQUEST_ERROR') {
        return {
          success: false,
          error: {
            code: error.code,
            description: error.description || 'Invalid payment request',
            source: error.source,
            step: error.step,
            reason: error.reason,
            metadata: error.metadata,
          },
        };
      } else if (error.code === 'NETWORK_ERROR') {
        return {
          success: false,
          error: {
            code: error.code,
            description: 'Network error. Please check your internet connection.',
          },
        };
      } else if (error.code === 'INVALID_OPTIONS') {
        return {
          success: false,
          error: {
            code: error.code,
            description: 'Invalid payment options provided.',
          },
        };
      } else {
        // User cancelled or other error
        return {
          success: false,
          error: {
            code: error.code || 'PAYMENT_CANCELLED',
            description: error.description || 'Payment was cancelled',
          },
        };
      }
    }
  },

  /**
   * Complete payment flow: Initiate -> Razorpay -> Verify
   */
  async processPayment(
    amount: number,
    type: 'membership' | 'class' | 'dropin',
    referenceId: string,
    paymentMethod: 'upi' | 'card' | 'netbanking',
    userDetails?: {
      name?: string;
      email?: string;
      contact?: string;
    }
  ): Promise<Payment> {
    try {
      // Step 1: Initiate payment on backend
      const request: InitiatePaymentRequest = {
        amount,
        type,
        referenceId,
        paymentMethod,
      };

      const paymentInit = await ApiPaymentService.initiatePayment(request);

      // Step 2: Open Razorpay checkout
      const razorpayOptions: RazorpayOptions = {
        description: `Payment for ${type}`,
        currency: 'INR',
        key: paymentInit.razorpayKeyId || RAZORPAY_KEY_ID,
        amount: paymentInit.amount * 100, // Convert to paise
        name: 'AstraYoga',
        order_id: paymentInit.razorpayOrderId,
        prefill: {
          email: userDetails?.email,
          contact: userDetails?.contact,
          name: userDetails?.name,
        },
        theme: {
          color: '#6B7F5A', // Sage green color
        },
      };

      const razorpayResult = await this.openCheckout(razorpayOptions);

      if (!razorpayResult.success || !razorpayResult.razorpayPaymentId) {
        throw new Error(
          razorpayResult.error?.description || 'Payment was cancelled or failed'
        );
      }

      // Step 3: Verify payment on backend
      const verifiedPayment = await ApiPaymentService.verifyPayment({
        paymentId: paymentInit.paymentId,
        orderId: paymentInit.orderId,
        razorpayPaymentId: razorpayResult.razorpayPaymentId,
        razorpayOrderId: razorpayResult.razorpayOrderId || paymentInit.razorpayOrderId || '',
        razorpaySignature: razorpayResult.razorpaySignature || '',
      });

      return verifiedPayment;
    } catch (error: any) {
      throw error;
    }
  },
};
