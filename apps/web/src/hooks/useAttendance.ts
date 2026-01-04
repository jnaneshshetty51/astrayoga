'use client'

import { useQuery } from '@tanstack/react-query';
import { AttendanceService } from '@/lib/api/services/attendance';

// Query keys
export const attendanceKeys = {
  all: ['attendance'] as const,
  history: (params?: any) => [...attendanceKeys.all, 'history', params] as const,
  stats: () => [...attendanceKeys.all, 'stats'] as const,
};

/**
 * Hook to fetch attendance history
 */
export function useAttendanceHistory(params?: {
  page?: number;
  pageSize?: number;
  startDate?: string;
  endDate?: string;
}) {
  return useQuery({
    queryKey: attendanceKeys.history(params),
    queryFn: () => AttendanceService.getAttendanceHistory(params),
  });
}

/**
 * Hook to fetch attendance statistics
 */
export function useAttendanceStats() {
  return useQuery({
    queryKey: attendanceKeys.stats(),
    queryFn: () => AttendanceService.getAttendanceStats(),
  });
}

