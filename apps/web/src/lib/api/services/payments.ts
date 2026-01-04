import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  Payment,
  InitiatePaymentRequest,
  InitiatePaymentResponse,
  VerifyPaymentRequest,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export class PaymentsService {
  /**
   * Get payment history
   */
  static async getPaymentHistory(params?: {
    page?: number;
    pageSize?: number;
  }): Promise<PaginatedResponse<Payment> | Payment[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Payment> | Payment[]>>(
      API_CONFIG.ENDPOINTS.PAYMENTS.LIST,
      { params }
    );
    return response.data.data;
  }

  /**
   * Get a single payment by ID
   */
  static async getPayment(id: string): Promise<Payment> {
    const response = await apiClient.get<ApiResponse<Payment>>(
      API_CONFIG.ENDPOINTS.PAYMENTS.DETAIL(id)
    );
    return response.data.data;
  }

  /**
   * Initiate payment
   */
  static async initiatePayment(data: InitiatePaymentRequest): Promise<InitiatePaymentResponse> {
    const response = await apiClient.post<ApiResponse<InitiatePaymentResponse>>(
      API_CONFIG.ENDPOINTS.PAYMENTS.INITIATE,
      data
    );
    return response.data.data;
  }

  /**
   * Verify payment
   */
  static async verifyPayment(data: VerifyPaymentRequest): Promise<{
    success: boolean;
    payment: Payment;
    message: string;
  }> {
    const response = await apiClient.post<ApiResponse<{
      success: boolean;
      payment: Payment;
      message: string;
    }>>(
      API_CONFIG.ENDPOINTS.PAYMENTS.VERIFY,
      data
    );
    return response.data.data;
  }
}

