import { useMutation, useQuery } from '@tanstack/react-query';
import { SupportService } from '../api/services';
import {
  CreateSupportTicketRequest,
  SupportTicket,
} from '../api/types';

// Query keys
export const supportKeys = {
  all: ['support'] as const,
  tickets: () => [...supportKeys.all, 'tickets'] as const,
};

/**
 * Hook to create a support ticket
 */
export function useCreateSupportTicket() {
  return useMutation({
    mutationFn: (data: CreateSupportTicketRequest) =>
      SupportService.createTicket(data),
  });
}

/**
 * Hook to fetch user's support tickets
 */
export function useSupportTickets() {
  return useQuery({
    queryKey: supportKeys.tickets(),
    queryFn: () => SupportService.getTickets(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

