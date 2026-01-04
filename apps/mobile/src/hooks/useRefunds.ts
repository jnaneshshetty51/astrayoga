import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RefundsService } from '../api/services';
import {
  GetRefundRequestsParams,
  ProcessRefundRequest,
} from '../api/types';

// Query keys
export const refundsKeys = {
  all: ['refunds'] as const,
  lists: () => [...refundsKeys.all, 'list'] as const,
  list: (params?: GetRefundRequestsParams) =>
    [...refundsKeys.lists(), params] as const,
  detail: (id: string) => [...refundsKeys.all, 'detail', id] as const,
};

/**
 * Hook to fetch refund requests
 */
export function useRefundRequests(params?: GetRefundRequestsParams) {
  return useQuery({
    queryKey: refundsKeys.list(params),
    queryFn: () => RefundsService.getRefundRequests(params),
    staleTime: 1000 * 30, // 30 seconds
  });
}

/**
 * Hook to fetch a single refund request
 */
export function useRefundRequest(id: string) {
  return useQuery({
    queryKey: refundsKeys.detail(id),
    queryFn: () => RefundsService.getRefundRequest(id),
    enabled: !!id,
  });
}

/**
 * Hook to process a refund (approve or reject)
 */
export function useProcessRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      refundRequestId,
      ...data
    }: ProcessRefundRequest) =>
      RefundsService.processRefund(refundRequestId, data),
    onSuccess: (response) => {
      // Invalidate refund requests list
      queryClient.invalidateQueries({ queryKey: refundsKeys.lists() });
      // Invalidate specific refund detail
      queryClient.invalidateQueries({
        queryKey: refundsKeys.detail(response.refund.id),
      });
      // Also invalidate payments since refund affects payment status
      queryClient.invalidateQueries({ queryKey: ['payments'] });
    },
  });
}

