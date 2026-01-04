'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { RefundsService, type ProcessRefundRequest } from '@/lib/api/services/refunds';
import { parseApiError } from '@/lib/api/client';
import { toast } from '@/lib/toast';

// Query keys
export const refundKeys = {
  all: ['refunds'] as const,
  lists: () => [...refundKeys.all, 'list'] as const,
  list: (params?: any) => [...refundKeys.lists(), params] as const,
  details: () => [...refundKeys.all, 'detail'] as const,
  detail: (id: string) => [...refundKeys.details(), id] as const,
};

/**
 * Hook to fetch list of refund requests
 */
export function useRefundRequests(params?: {
  page?: number;
  pageSize?: number;
  status?: 'pending' | 'approved' | 'rejected' | 'processed';
}) {
  return useQuery({
    queryKey: refundKeys.list(params),
    queryFn: () => RefundsService.getRefunds(params),
  });
}

/**
 * Hook to fetch a single refund request
 */
export function useRefund(id: string | undefined) {
  return useQuery({
    queryKey: refundKeys.detail(id || ''),
    queryFn: () => RefundsService.getRefund(id!),
    enabled: !!id,
  });
}

/**
 * Hook to process a refund (approve or reject)
 */
export function useProcessRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ProcessRefundRequest }) =>
      RefundsService.processRefund(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: refundKeys.all });
      queryClient.invalidateQueries({ queryKey: refundKeys.detail(variables.id) });
      toast.success(
        variables.data.action === 'approve'
          ? 'Refund approved and processing'
          : 'Refund request rejected'
      );
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to process refund');
      throw apiError;
    },
  });
}

