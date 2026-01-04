import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  RefundRequest,
  ProcessRefundRequest,
  ProcessRefundResponse,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export type {
  RefundRequest,
  ProcessRefundRequest,
  ProcessRefundResponse,
  ApiResponse,
  PaginatedResponse,
};

export class RefundsService {
  /**
   * Get list of refund requests
   */
  static async getRefunds(params?: {
    page?: number;
    pageSize?: number;
    status?: 'pending' | 'approved' | 'rejected' | 'processed';
  }): Promise<PaginatedResponse<RefundRequest> | RefundRequest[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<RefundRequest> | RefundRequest[]>>(
      API_CONFIG.ENDPOINTS.REFUNDS.LIST,
      { params }
    );
    return response.data.data;
  }

  /**
   * Get a single refund request by ID
   */
  static async getRefund(id: string): Promise<RefundRequest> {
    const response = await apiClient.get<ApiResponse<RefundRequest>>(
      API_CONFIG.ENDPOINTS.REFUNDS.DETAIL(id)
    );
    return response.data.data;
  }

  /**
   * Process a refund (approve or reject)
   */
  static async processRefund(
    id: string,
    data: ProcessRefundRequest
  ): Promise<ProcessRefundResponse> {
    const response = await apiClient.post<ApiResponse<ProcessRefundResponse>>(
      API_CONFIG.ENDPOINTS.REFUNDS.PROCESS(id),
      data
    );
    return response.data.data;
  }
}

