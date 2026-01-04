import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BookingsService } from '../api/services';
import { notificationService } from '../services/notifications';
import { ClassType } from '../api/types';

// Query keys
export const bookingsKeys = {
  all: ['bookings'] as const,
  lists: () => [...bookingsKeys.all, 'list'] as const,
  upcoming: () => [...bookingsKeys.all, 'upcoming'] as const,
  past: () => [...bookingsKeys.all, 'past'] as const,
  detail: (id: string) => [...bookingsKeys.all, 'detail', id] as const,
};

/**
 * Hook to fetch all bookings
 */
export function useBookings() {
  return useQuery({
    queryKey: bookingsKeys.lists(),
    queryFn: () => BookingsService.getBookings(),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}

/**
 * Hook to fetch upcoming bookings
 */
export function useUpcomingBookings() {
  return useQuery({
    queryKey: bookingsKeys.upcoming(),
    queryFn: () => BookingsService.getUpcomingBookings(),
    staleTime: 1000 * 60 * 2,
  });
}

/**
 * Hook to fetch past bookings
 */
export function usePastBookings() {
  return useQuery({
    queryKey: bookingsKeys.past(),
    queryFn: () => BookingsService.getPastBookings(),
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook to fetch a single booking
 */
export function useBooking(id: string) {
  return useQuery({
    queryKey: bookingsKeys.detail(id),
    queryFn: () => BookingsService.getBookingById(id),
    enabled: !!id,
  });
}


/**
 * Hook to cancel a booking
 */
export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookingId: string) => BookingsService.cancelBooking(bookingId),
    onSuccess: async (response) => {
      // Invalidate all booking queries
      queryClient.invalidateQueries({ queryKey: bookingsKeys.all });
      // Also invalidate classes since booked count changes
      queryClient.invalidateQueries({ queryKey: ['classes'] });

      // Cancel scheduled reminder notification
      try {
        const booking = response.booking;
        if (booking?.classId) {
          await notificationService.cancelClassReminder(booking.classId);
        }
      } catch (error) {
        console.warn('Failed to cancel class reminder:', error);
      }
    },
  });
}

