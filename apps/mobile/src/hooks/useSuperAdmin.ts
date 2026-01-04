import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import SuperAdminService, {
  type PlatformStats,
  type PlatformHealth,
  type PlatformSettings,
  type SuperAdminOrganization,
  type GetOrganizationsParams,
} from '../api/services/super-admin';

// Query keys
const SUPER_ADMIN_ALL = ['super-admin'] as const;
const ORGS_ALL = [...SUPER_ADMIN_ALL, 'organizations'] as const;

export const superAdminKeys = {
  all: SUPER_ADMIN_ALL,
  platform: {
    stats: () => [...SUPER_ADMIN_ALL, 'platform', 'stats'] as const,
    health: () => [...SUPER_ADMIN_ALL, 'platform', 'health'] as const,
    settings: () => [...SUPER_ADMIN_ALL, 'platform', 'settings'] as const,
  },
  organizations: {
    all: ORGS_ALL,
    lists: () => [...ORGS_ALL, 'list'] as const,
    list: (params?: GetOrganizationsParams) => [...ORGS_ALL, 'list', params] as const,
  },
};

/**
 * Hook to fetch platform statistics
 */
export function usePlatformStats() {
  return useQuery({
    queryKey: superAdminKeys.platform.stats(),
    queryFn: () => SuperAdminService.getPlatformStats(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook to fetch platform health
 */
export function usePlatformHealth() {
  return useQuery({
    queryKey: superAdminKeys.platform.health(),
    queryFn: () => SuperAdminService.getPlatformHealth(),
    staleTime: 1000 * 30, // 30 seconds
  });
}

/**
 * Hook to fetch organizations
 */
export function useSuperAdminOrganizations(params?: GetOrganizationsParams) {
  return useQuery({
    queryKey: superAdminKeys.organizations.list(params),
    queryFn: () => SuperAdminService.getOrganizations(params),
  });
}

/**
 * Hook to fetch platform settings
 */
export function usePlatformSettings() {
  return useQuery({
    queryKey: superAdminKeys.platform.settings(),
    queryFn: () => SuperAdminService.getPlatformSettings(),
  });
}

/**
 * Hook to update platform settings
 */
export function useUpdatePlatformSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<PlatformSettings>) => SuperAdminService.updatePlatformSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: superAdminKeys.platform.settings() });
    },
  });
}

