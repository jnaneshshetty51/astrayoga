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

export default PaymentService;

