import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import { InitiatePaymentRequest, InitiatePaymentResponse, Payment } from '../types';

export const PaymentService = {
  /**
   * Initiate payment on backend and get order details
   */
  async initiatePayment(
    data: InitiatePaymentRequest
  ): Promise<InitiatePaymentResponse> {
    try {
      const response = await apiClient.post<InitiatePaymentResponse>(
        API_CONFIG.ENDPOINTS.PAYMENTS.INITIATE,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Verify payment on backend after Razorpay payment
   */
  async verifyPayment(data: {
    paymentId: string;
    orderId: string;
    razorpayPaymentId: string;
    razorpayOrderId: string;
    razorpaySignature: string;
  }): Promise<Payment> {
    try {
      const response = await apiClient.post<Payment>(
        API_CONFIG.ENDPOINTS.PAYMENTS.VERIFY,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

export const MockPaymentService = {
  async initiatePayment(
    data: InitiatePaymentRequest
  ): Promise<InitiatePaymentResponse> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return {
      paymentId: `pay_${Date.now()}`,
      orderId: `order_${Date.now()}`,
      amount: data.amount,
      currency: 'INR',
      razorpayOrderId: `order_${Date.now()}`,
      razorpayKeyId: 'rzp_test_YOUR_KEY_ID',
    };
  },

  async verifyPayment(data: {
    paymentId: string;
    orderId: string;
    razorpayPaymentId: string;
    razorpayOrderId: string;
    razorpaySignature: string;
  }): Promise<Payment> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return {
      id: data.paymentId,
      userId: '1',
      amount: 2500, // Mock amount
      currency: 'INR',
      status: 'completed',
      type: 'membership',
      description: 'Membership Renewal',
      paymentMethod: 'UPI',
      transactionId: data.razorpayPaymentId,
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
    };
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockPaymentService : PaymentService;

