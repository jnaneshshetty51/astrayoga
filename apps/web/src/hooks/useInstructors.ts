'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { InstructorsService, type CreateInstructorRequest, type UpdateInstructorRequest } from '@/lib/api/services/instructors';
import { parseApiError } from '@/lib/api/client';
import { toast } from '@/lib/toast';

// Query keys
export const instructorKeys = {
  all: ['instructors'] as const,
  lists: () => [...instructorKeys.all, 'list'] as const,
  list: (params?: any) => [...instructorKeys.lists(), params] as const,
  details: () => [...instructorKeys.all, 'detail'] as const,
  detail: (id: string) => [...instructorKeys.details(), id] as const,
  dashboardStats: () => [...instructorKeys.all, 'dashboard-stats'] as const,
};


/**
 * Hook to fetch list of instructors
 */
export function useInstructors(params?: { page?: number; pageSize?: number; search?: string }) {
  return useQuery({
    queryKey: instructorKeys.list(params),
    queryFn: () => InstructorsService.getInstructors(params),
  });
}

/**
 * Hook to fetch a single instructor
 */
export function useInstructor(id: string | undefined) {
  return useQuery({
    queryKey: instructorKeys.detail(id || ''),
    queryFn: () => InstructorsService.getInstructor(id!),
    enabled: !!id,
  });
}

/**
 * Hook to create an instructor
 */
export function useCreateInstructor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateInstructorRequest) => InstructorsService.createInstructor(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: instructorKeys.all });
      toast.success('Instructor created successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to create instructor');
      throw apiError;
    },
  });
}

/**
 * Hook to update an instructor
 */
export function useUpdateInstructor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateInstructorRequest }) =>
      InstructorsService.updateInstructor(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: instructorKeys.all });
      queryClient.invalidateQueries({ queryKey: instructorKeys.detail(variables.id) });
      toast.success('Instructor updated successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to update instructor');
      throw apiError;
    },
  });
}

/**
 * Hook to delete an instructor
 */
export function useDeleteInstructor() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => InstructorsService.deleteInstructor(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: instructorKeys.all });
      toast.success('Instructor deleted successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to delete instructor');
      throw apiError;
    },
  });
}

/**
 * Hook to fetch instructor dashboard statistics
 */
export function useInstructorDashboardStats() {
  return useQuery({
    queryKey: instructorKeys.dashboardStats(),
    queryFn: () => InstructorsService.getDashboardStats(),
  });
}


