import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  RefundRequest,
  ProcessRefundRequest,
  ProcessRefundResponse,
  GetRefundRequestsParams,
  PaginatedResponse,
} from '../types';

export const RefundsService = {
  /**
   * Get refund requests (admin only)
   */
  async getRefundRequests(
    params?: GetRefundRequestsParams
  ): Promise<PaginatedResponse<RefundRequest>> {
    try {
      const response = await apiClient.get<PaginatedResponse<RefundRequest>>(
        API_CONFIG.ENDPOINTS.REFUNDS.LIST,
        { params }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get refund request details
   */
  async getRefundRequest(id: string): Promise<RefundRequest> {
    try {
      const response = await apiClient.get<RefundRequest>(
        API_CONFIG.ENDPOINTS.REFUNDS.DETAIL(id)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Process a refund (approve or reject)
   */
  async processRefund(
    refundRequestId: string,
    data: Omit<ProcessRefundRequest, 'refundRequestId'>
  ): Promise<ProcessRefundResponse> {
    try {
      const response = await apiClient.post<ProcessRefundResponse>(
        API_CONFIG.ENDPOINTS.REFUNDS.PROCESS(refundRequestId),
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default RefundsService;

