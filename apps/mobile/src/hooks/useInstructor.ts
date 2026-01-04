import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { InstructorService } from '../api/services';
import { MarkAttendanceRequest } from '../api';

// Query keys
export const instructorKeys = {
  all: ['instructor'] as const,
  today: () => [...instructorKeys.all, 'today'] as const,
  schedule: (weekStart?: string) => [...instructorKeys.all, 'schedule', weekStart] as const,
  earnings: (month?: string) => [...instructorKeys.all, 'earnings', month] as const,
  payouts: () => [...instructorKeys.all, 'payouts'] as const,
};

/**
 * Hook to fetch today's classes for instructor
 */
export function useInstructorToday() {
  return useQuery({
    queryKey: instructorKeys.today(),
    queryFn: () => InstructorService.getTodayClasses(),
    staleTime: 1000 * 60 * 2, // 2 minutes (today's schedule changes)
  });
}

/**
 * Hook to fetch instructor's weekly schedule
 */
export function useInstructorSchedule(weekStart?: string) {
  return useQuery({
    queryKey: instructorKeys.schedule(weekStart),
    queryFn: () => InstructorService.getWeeklySchedule(weekStart),
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook to mark attendance
 */
export function useMarkAttendance() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MarkAttendanceRequest) =>
      InstructorService.markAttendance(data),
    onSuccess: () => {
      // Invalidate today's classes to get updated attendance counts
      queryClient.invalidateQueries({ queryKey: instructorKeys.today() });
    },
  });
}

/**
 * Hook to fetch instructor earnings
 */
export function useInstructorEarnings(month?: string) {
  return useQuery({
    queryKey: instructorKeys.earnings(month),
    queryFn: () => InstructorService.getEarnings(month),
    staleTime: 1000 * 60 * 10,
  });
}

/**
 * Hook to fetch payout history
 */
export function usePayoutHistory() {
  return useQuery({
    queryKey: instructorKeys.payouts(),
    queryFn: () => InstructorService.getPayoutHistory(),
    staleTime: 1000 * 60 * 10,
  });
}

