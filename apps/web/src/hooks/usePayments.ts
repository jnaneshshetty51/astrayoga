'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { PaymentsService } from '@/lib/api/services/payments';
import type { InitiatePaymentRequest, VerifyPaymentRequest } from '@/lib/api/types';
import { parseApiError } from '@/lib/api/client';

// Query keys
export const paymentKeys = {
  all: ['payments'] as const,
  lists: () => [...paymentKeys.all, 'list'] as const,
  list: (params?: any) => [...paymentKeys.lists(), params] as const,
  details: () => [...paymentKeys.all, 'detail'] as const,
  detail: (id: string) => [...paymentKeys.details(), id] as const,
};

/**
 * Hook to fetch payment history
 */
export function usePaymentHistory(params?: { page?: number; pageSize?: number }) {
  return useQuery({
    queryKey: paymentKeys.list(params),
    queryFn: () => PaymentsService.getPaymentHistory(params),
  });
}

/**
 * Hook to fetch a single payment
 */
export function usePayment(id: string | undefined) {
  return useQuery({
    queryKey: paymentKeys.detail(id || ''),
    queryFn: () => PaymentsService.getPayment(id!),
    enabled: !!id,
  });
}

/**
 * Hook to initiate payment
 */
export function useInitiatePayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InitiatePaymentRequest) => PaymentsService.initiatePayment(data),
    onSuccess: () => {
      // Invalidate payment queries
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
      queryClient.invalidateQueries({ queryKey: ['memberships'] });
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      console.error('Failed to initiate payment:', apiError);
      throw apiError;
    },
  });
}

/**
 * Hook to verify payment
 */
export function useVerifyPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: VerifyPaymentRequest) => PaymentsService.verifyPayment(data),
    onSuccess: () => {
      // Invalidate payment and membership queries
      queryClient.invalidateQueries({ queryKey: paymentKeys.all });
      queryClient.invalidateQueries({ queryKey: ['memberships'] });
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      console.error('Failed to verify payment:', apiError);
      throw apiError;
    },
  });
}

