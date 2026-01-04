'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ClassesService } from '@/lib/api/services/classes';
import type { ClassType, ClassListParams, BookClassRequest } from '@/lib/api/types';
import { parseApiError } from '@/lib/api/client';
import { toast } from '@/lib/toast';

// Query keys
export const classKeys = {
  all: ['classes'] as const,
  lists: () => [...classKeys.all, 'list'] as const,
  list: (params?: ClassListParams) => [...classKeys.lists(), params] as const,
  details: () => [...classKeys.all, 'detail'] as const,
  detail: (id: string) => [...classKeys.details(), id] as const,
};

/**
 * Hook to fetch list of classes
 */
export function useClasses(params?: ClassListParams) {
  return useQuery({
    queryKey: classKeys.list(params),
    queryFn: () => ClassesService.getClasses(params),
    enabled: true,
  });
}

/**
 * Hook to fetch a single class
 */
export function useClass(id: string | undefined) {
  return useQuery({
    queryKey: classKeys.detail(id || ''),
    queryFn: () => ClassesService.getClass(id!),
    enabled: !!id,
  });
}

/**
 * Hook to book a class
 */
export function useBookClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BookClassRequest) => ClassesService.bookClass(data),
    onSuccess: () => {
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: classKeys.all });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success('Class booked successfully!');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to book class');
      throw apiError;
    },
  });
}

/**
 * Hook to cancel a class booking
 */
export function useCancelClassBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => ClassesService.cancelBooking(classId),
    onSuccess: () => {
      // Invalidate related queries
      queryClient.invalidateQueries({ queryKey: classKeys.all });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      toast.success('Booking cancelled successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to cancel booking');
      throw apiError;
    },
  });
}

/**
 * Hook to join waitlist
 */
export function useJoinWaitlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => ClassesService.joinWaitlist(classId),
    onSuccess: (data) => {
      // Invalidate class details
      queryClient.invalidateQueries({ queryKey: classKeys.all });
      toast.success(`Added to waitlist! Position: #${data.position}`);
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to join waitlist');
      throw apiError;
    },
  });
}

