import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService } from '../api/services';
import { UpdateProfileRequest } from '../api';

// Query keys
export const userKeys = {
  all: ['user'] as const,
  profile: () => [...userKeys.all, 'profile'] as const,
  attendance: () => [...userKeys.all, 'attendance'] as const,
  attendanceStats: () => [...userKeys.all, 'attendance', 'stats'] as const,
  attendanceHistory: () => [...userKeys.all, 'attendance', 'history'] as const,
};

/**
 * Hook to fetch user profile
 */
export function useUserProfile() {
  return useQuery({
    queryKey: userKeys.profile(),
    queryFn: () => UserService.getProfile(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

/**
 * Hook to update user profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => UserService.updateProfile(data),
    onSuccess: (updatedUser) => {
      // Update profile in cache
      queryClient.setQueryData(userKeys.profile(), updatedUser);
      // Also invalidate attendance queries as they may depend on user data
      queryClient.invalidateQueries({ queryKey: userKeys.attendance() });
    },
  });
}

/**
 * Hook to fetch attendance stats
 */
export function useAttendanceStats() {
  return useQuery({
    queryKey: userKeys.attendanceStats(),
    queryFn: () => UserService.getAttendanceStats(),
    staleTime: 1000 * 60 * 5,
  });
}

/**
 * Hook to fetch attendance history
 */
export function useAttendanceHistory() {
  return useQuery({
    queryKey: userKeys.attendanceHistory(),
    queryFn: () => UserService.getAttendanceHistory(),
    staleTime: 1000 * 60 * 5,
  });
}

