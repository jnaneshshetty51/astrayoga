'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { SuperAdminService } from '@/lib/api/services/super-admin';
import type {
  Organization,
  OrganizationListParams,
  UpdateOrganizationData,
  PlatformStats,
  PlatformSettings,
  UpdatePlatformSettingsData,
  PaymentListParams,
  AuditLogParams,
  Subscription,
  SuperAdminPayment,
  AuditLog,
} from '@/lib/api/services/super-admin';
import { parseApiError } from '@/lib/api/client';
import { toast } from '@/lib/toast';

// Query keys
const SUPER_ADMIN_BASE = ['super-admin'] as const;

export const superAdminKeys = {
  all: SUPER_ADMIN_BASE,
  organizations: {
    all: [...SUPER_ADMIN_BASE, 'organizations'] as const,
    lists: () => [...SUPER_ADMIN_BASE, 'organizations', 'list'] as const,
    list: (params?: OrganizationListParams) => [...SUPER_ADMIN_BASE, 'organizations', 'list', params] as const,
    details: () => [...SUPER_ADMIN_BASE, 'organizations', 'detail'] as const,
    detail: (id: string) => [...SUPER_ADMIN_BASE, 'organizations', 'detail', id] as const,
  },
  platform: {
    stats: (timeRange?: string) => [...SUPER_ADMIN_BASE, 'platform', 'stats', timeRange] as const,
    health: () => [...SUPER_ADMIN_BASE, 'platform', 'health'] as const,
    settings: () => [...SUPER_ADMIN_BASE, 'platform', 'settings'] as const,
  },
  payments: {
    all: [...SUPER_ADMIN_BASE, 'payments'] as const,
    lists: () => [...SUPER_ADMIN_BASE, 'payments', 'list'] as const,
    list: (params?: PaymentListParams) => [...SUPER_ADMIN_BASE, 'payments', 'list', params] as const,
  },
  subscriptions: {
    all: [...SUPER_ADMIN_BASE, 'subscriptions'] as const,
    lists: () => [...SUPER_ADMIN_BASE, 'subscriptions', 'list'] as const,
    list: (params?: { status?: string }) => [...SUPER_ADMIN_BASE, 'subscriptions', 'list', params] as const,
  },
  auditLogs: {
    all: [...SUPER_ADMIN_BASE, 'audit-logs'] as const,
    lists: () => [...SUPER_ADMIN_BASE, 'audit-logs', 'list'] as const,
    list: (params?: AuditLogParams) => [...SUPER_ADMIN_BASE, 'audit-logs', 'list', params] as const,
  },
};

/**
 * Hook to fetch list of organizations (Super Admin)
 */
export function useSuperAdminOrganizations(params?: OrganizationListParams) {
  return useQuery({
    queryKey: superAdminKeys.organizations.list(params),
    queryFn: () => SuperAdminService.getOrganizations(params),
    enabled: true,
  });
}

/**
 * Hook to fetch a single organization (Super Admin)
 */
export function useSuperAdminOrganization(id: string | undefined) {
  return useQuery({
    queryKey: superAdminKeys.organizations.detail(id || ''),
    queryFn: () => SuperAdminService.getOrganization(id!),
    enabled: !!id,
  });
}

/**
 * Hook to update an organization (Super Admin)
 */
export function useUpdateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateOrganizationData }) =>
      SuperAdminService.updateOrganization(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: superAdminKeys.organizations.all });
      queryClient.setQueryData(superAdminKeys.organizations.detail(data.id), data);
      toast.success('Organization updated successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to update organization');
      throw apiError;
    },
  });
}

/**
 * Hook to delete an organization (Super Admin)
 */
export function useDeleteOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => SuperAdminService.deleteOrganization(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: superAdminKeys.organizations.all });
      toast.success('Organization deleted successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to delete organization');
      throw apiError;
    },
  });
}

/**
 * Hook to fetch platform statistics
 */
export function usePlatformStats(timeRange?: '7d' | '30d' | '90d' | '1y') {
  return useQuery({
    queryKey: superAdminKeys.platform.stats(timeRange),
    queryFn: () => SuperAdminService.getPlatformStats(timeRange),
    enabled: true,
  });
}

/**
 * Hook to fetch platform health
 */
export function usePlatformHealth() {
  return useQuery({
    queryKey: superAdminKeys.platform.health(),
    queryFn: () => SuperAdminService.getPlatformHealth(),
    enabled: true,
    refetchInterval: 60000, // Refetch every minute
  });
}

/**
 * Hook to fetch platform settings
 */
export function usePlatformSettings() {
  return useQuery({
    queryKey: superAdminKeys.platform.settings(),
    queryFn: () => SuperAdminService.getPlatformSettings(),
    enabled: true,
  });
}

/**
 * Hook to update platform settings
 */
export function useUpdatePlatformSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdatePlatformSettingsData) => SuperAdminService.updatePlatformSettings(data),
    onSuccess: (data) => {
      queryClient.setQueryData(superAdminKeys.platform.settings(), data);
      queryClient.invalidateQueries({ queryKey: superAdminKeys.platform.settings() });
      toast.success('Platform settings updated successfully');
    },
    onError: (error) => {
      const apiError = parseApiError(error);
      toast.error(apiError.message || 'Failed to update platform settings');
      throw apiError;
    },
  });
}

/**
 * Hook to fetch all payments across platform
 */
export function useAllPayments(params?: PaymentListParams) {
  return useQuery({
    queryKey: superAdminKeys.payments.list(params),
    queryFn: () => SuperAdminService.getAllPayments(params),
    enabled: true,
  });
}

/**
 * Hook to fetch all subscriptions
 */
export function useSubscriptions(params?: { status?: string }) {
  return useQuery({
    queryKey: superAdminKeys.subscriptions.list(params),
    queryFn: () => SuperAdminService.getSubscriptions(params),
    enabled: true,
  });
}

/**
 * Hook to fetch audit logs
 */
export function useAuditLogs(params?: AuditLogParams) {
  return useQuery({
    queryKey: superAdminKeys.auditLogs.list(params),
    queryFn: () => SuperAdminService.getAuditLogs(params),
    enabled: true,
  });
}

