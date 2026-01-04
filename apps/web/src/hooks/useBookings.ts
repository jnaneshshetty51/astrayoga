'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BookingsService } from '@/lib/api/services/bookings';
import type { BookClassRequest } from '@/lib/api/types';
import { parseApiError } from '@/lib/api/client';
import { toast } from '@/lib/toast';

// Query keys
export const bookingKeys = {
  all: ['bookings'] as const,
  lists: () => [...bookingKeys.all, 'list'] as const,
  list: (params?: any) => [...bookingKeys.lists(), params] as const,
  upcoming: () => [...bookingKeys.all, 'upcoming'] as const,
  past: () => [...bookingKeys.all, 'past'] as const,
  details: () => [...bookingKeys.all, 'detail'] as const,
  detail: (id: string) => [...bookingKeys.details(), id] as const,
};

/**
 * Hook to fetch all bookings
 */
export function useBookings(params?: { status?: 'upcoming' | 'past' | 'all' }) {
  return useQuery({
    queryKey: bookingKeys.list(params),
    queryFn: () => BookingsService.getBookings(params),
  });
}

/**
 * Hook to fetch upcoming bookings
 */
export function useUpcomingBookings() {
  return useQuery({
    queryKey: bookingKeys.upcoming(),
    queryFn: () => BookingsService.getUpcomingBookings(),
  });
}

/**
 * Hook to fetch past bookings
 */
export function usePastBookings() {
  return useQuery({
    queryKey: bookingKeys.past(),
    queryFn: () => BookingsService.getPastBookings(),
  });
}

/**
 * Hook to fetch a single booking
 */
export function useBooking(id: string | undefined) {
  return useQuery({
    queryKey: bookingKeys.detail(id || ''),
    queryFn: () => BookingsService.getBooking(id!),
    enabled: !!id,
  });
}

/**
 * Hook to cancel a booking
 */
export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => BookingsService.cancelBooking(id),
    onSuccess: () => {
      // Invalidate booking queries
      queryClient.invalidateQueries({ queryKey: bookingKeys.all });
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      toast.success('Booking cancelled successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to cancel booking');
      throw apiError;
    },
  });
}

