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

// ============= MOCK IMPLEMENTATION =============

const createMockRefundRequest = (
  id: string,
  paymentId: string,
  userId: string,
  userName: string,
  userEmail: string,
  amount: number,
  reason: string,
  status: RefundRequest['status'],
  daysAgo: number
): RefundRequest => ({
  id,
  paymentId,
  payment: {
    id: paymentId,
    userId,
    amount,
    currency: 'INR',
    status: status === 'completed' ? 'refunded' : 'completed',
    type: 'membership',
    description: 'Monthly Unlimited Membership',
    paymentMethod: 'UPI',
    transactionId: `TXN-${paymentId}`,
    createdAt: new Date(Date.now() - (daysAgo + 5) * 86400000).toISOString(),
    completedAt: new Date(Date.now() - (daysAgo + 5) * 86400000).toISOString(),
  },
  userId,
  userName,
  userEmail,
  requestedAmount: amount,
  reason,
  status,
  requestedAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
  processedAt:
    status !== 'pending'
      ? new Date(Date.now() - (daysAgo - 1) * 86400000).toISOString()
      : undefined,
  processedBy: status !== 'pending' ? 'Admin User' : undefined,
  refundId: status === 'completed' ? `REF-${id}` : undefined,
});

const MOCK_REFUND_REQUESTS: RefundRequest[] = [
  createMockRefundRequest(
    'ref-1',
    'pay-1',
    'user-1',
    'Priya Sharma',
    'priya@example.com',
    1500,
    'Cancelled membership before start date',
    'pending',
    2
  ),
  createMockRefundRequest(
    'ref-2',
    'pay-2',
    'user-2',
    'Arjun Reddy',
    'arjun@example.com',
    500,
    'Class was cancelled by studio',
    'approved',
    5
  ),
  createMockRefundRequest(
    'ref-3',
    'pay-3',
    'user-3',
    'Meera Singh',
    'meera@example.com',
    2000,
    'Duplicate payment',
    'completed',
    7
  ),
  createMockRefundRequest(
    'ref-4',
    'pay-4',
    'user-4',
    'Rahul Gupta',
    'rahul@example.com',
    300,
    'Not satisfied with service',
    'rejected',
    10
  ),
];

export const MockRefundsService = {
  async getRefundRequests(
    params?: GetRefundRequestsParams
  ): Promise<PaginatedResponse<RefundRequest>> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    let filtered = [...MOCK_REFUND_REQUESTS];

    // Filter by status
    if (params?.status) {
      filtered = filtered.filter((r) => r.status === params.status);
    }

    // Filter by paymentId
    if (params?.paymentId) {
      filtered = filtered.filter((r) => r.paymentId === params.paymentId);
    }

    // Filter by userId
    if (params?.userId) {
      filtered = filtered.filter((r) => r.userId === params.userId);
    }

    const page = params?.page || 1;
    const pageSize = params?.pageSize || 20;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;

    return {
      items: filtered.slice(start, end),
      total: filtered.length,
      page,
      pageSize,
      totalPages: Math.ceil(filtered.length / pageSize),
    };
  },

  async getRefundRequest(id: string): Promise<RefundRequest> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const refund = MOCK_REFUND_REQUESTS.find((r) => r.id === id);
    if (!refund) {
      throw { message: 'Refund request not found', status: 404 };
    }
    return refund;
  },

  async processRefund(
    refundRequestId: string,
    data: Omit<ProcessRefundRequest, 'refundRequestId'>
  ): Promise<ProcessRefundResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const refund = MOCK_REFUND_REQUESTS.find((r) => r.id === refundRequestId);
    if (!refund) {
      throw { message: 'Refund request not found', status: 404 };
    }

    const updatedRefund: RefundRequest = {
      ...refund,
      status:
        data.action === 'approve'
          ? ('processing' as const)
          : ('rejected' as const),
      processedAt: new Date().toISOString(),
      processedBy: 'Admin User',
      rejectionReason: data.action === 'reject' ? data.rejectionReason : undefined,
      notes: data.notes,
      refundId:
        data.action === 'approve' ? `REF-${Date.now()}` : undefined,
    };

    // Update in mock array
    const index = MOCK_REFUND_REQUESTS.findIndex((r) => r.id === refundRequestId);
    if (index !== -1) {
      MOCK_REFUND_REQUESTS[index] = updatedRefund;
    }

    return {
      success: true,
      refund: updatedRefund,
      message:
        data.action === 'approve'
          ? 'Refund approved and processing'
          : 'Refund request rejected',
    };
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockRefundsService : RefundsService;

