'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MembershipsService, type RenewMembershipRequest } from '@/lib/api/services/memberships';
import { parseApiError } from '@/lib/api/client';

// Query keys
export const membershipKeys = {
  all: ['memberships'] as const,
  current: () => [...membershipKeys.all, 'current'] as const,
  plans: () => [...membershipKeys.all, 'plans'] as const,
  history: () => [...membershipKeys.all, 'history'] as const,
};

/**
 * Hook to fetch current membership
 */
export function useCurrentMembership() {
  return useQuery({
    queryKey: membershipKeys.current(),
    queryFn: () => MembershipsService.getCurrentMembership(),
  });
}

/**
 * Hook to fetch membership plans
 */
export function useMembershipPlans() {
  return useQuery({
    queryKey: membershipKeys.plans(),
    queryFn: () => MembershipsService.getMembershipPlans(),
  });
}

/**
 * Hook to fetch membership history
 */
export function useMembershipHistory() {
  return useQuery({
    queryKey: membershipKeys.history(),
    queryFn: () => MembershipsService.getMembershipHistory(),
  });
}

/**
 * Hook to renew membership
 */
export function useRenewMembership() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RenewMembershipRequest) => MembershipsService.renewMembership(data),
    onSuccess: () => {
      // Invalidate membership queries
      queryClient.invalidateQueries({ queryKey: membershipKeys.all });
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      console.error('Failed to renew membership:', apiError);
      throw apiError;
    },
  });
}

/**
 * Hook to validate promo code
 */
export function useValidatePromoCode() {
  return useMutation({
    mutationFn: ({ code, planId }: { code: string; planId: string }) =>
      MembershipsService.validatePromoCode(code, planId),
    onError: (error) => {
      const apiError = parseApiError(error);
      console.error('Failed to validate promo code:', apiError);
      throw apiError;
    },
  });
}

