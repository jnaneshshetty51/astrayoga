import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MembershipService } from '../api/services';
import { RenewMembershipRequest } from '../api';

// Query keys
export const membershipKeys = {
  all: ['membership'] as const,
  current: () => [...membershipKeys.all, 'current'] as const,
  plans: () => [...membershipKeys.all, 'plans'] as const,
  payments: () => [...membershipKeys.all, 'payments'] as const,
};

/**
 * Hook to fetch current membership
 */
export function useCurrentMembership() {
  return useQuery({
    queryKey: membershipKeys.current(),
    queryFn: () => MembershipService.getCurrentMembership(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Hook to fetch available plans
 */
export function useMembershipPlans() {
  return useQuery({
    queryKey: membershipKeys.plans(),
    queryFn: () => MembershipService.getPlans(),
    staleTime: 1000 * 60 * 60, // 1 hour (plans don't change often)
  });
}

/**
 * Hook to fetch payment history
 */
export function usePaymentHistory() {
  return useQuery({
    queryKey: membershipKeys.payments(),
    queryFn: () => MembershipService.getPaymentHistory(),
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook to renew membership
 */
export function useRenewMembership() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: RenewMembershipRequest) =>
      MembershipService.renewMembership(data),
    onSuccess: () => {
      // Invalidate current membership
      queryClient.invalidateQueries({ queryKey: membershipKeys.current() });
      // Invalidate payment history
      queryClient.invalidateQueries({ queryKey: membershipKeys.payments() });
      // Invalidate user profile (membership info may be cached there)
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
}

