'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService } from '@/lib/api/services/user';
import type { UpdateProfileRequest } from '@/lib/api/types';
import { parseApiError } from '@/lib/api/client';
import { toast } from '@/lib/toast';

// Query keys
export const userKeys = {
  all: ['user'] as const,
  profile: () => [...userKeys.all, 'profile'] as const,
};

/**
 * Hook to fetch current user profile
 */
export function useUserProfile() {
  return useQuery({
    queryKey: userKeys.profile(),
    queryFn: () => UserService.getProfile(),
  });
}

/**
 * Hook to update user profile
 */
export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProfileRequest) => UserService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
      queryClient.invalidateQueries({ queryKey: ['auth'] });
      toast.success('Profile updated successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to update profile');
      throw apiError;
    },
  });
}

/**
 * Hook to upload profile image
 */
export function useUploadProfileImage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => UserService.uploadImage(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.all });
      queryClient.invalidateQueries({ queryKey: ['auth'] });
      toast.success('Profile picture updated successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to upload image');
      throw apiError;
    },
  });
}

/**
 * Hook to delete user account
 */
export function useDeleteAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => UserService.deleteAccount(),
    onSuccess: () => {
      queryClient.clear(); // Clear all queries
      toast.success('Account deleted successfully');
      // Redirect will be handled by auth context
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to delete account');
      throw apiError;
    },
  });
}

