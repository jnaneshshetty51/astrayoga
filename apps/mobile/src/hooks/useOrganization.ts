import { useQuery } from '@tanstack/react-query';
import OrganizationService, {
  type OrganizationStats,
  type Location,
  type OrganizationClass,
  type OrganizationClient,
  type OrganizationInstructor,
  type GetLocationsParams,
  type GetClassesParams,
  type GetClientsParams,
  type GetInstructorsParams,
} from '../api/services/organization';

// Query keys
const BASE_KEY = ['organization'] as const;

export const organizationKeys = {
  all: BASE_KEY,
  stats: () => [...BASE_KEY, 'stats'] as const,
  locations: {
    all: [...BASE_KEY, 'locations'] as const,
    lists: () => [...BASE_KEY, 'locations', 'list'] as const,
    list: (params?: GetLocationsParams) => [...BASE_KEY, 'locations', 'list', params] as const,
    details: () => [...BASE_KEY, 'locations', 'detail'] as const,
    detail: (id: string) => [...BASE_KEY, 'locations', 'detail', id] as const,
  },
  classes: {
    all: [...BASE_KEY, 'classes'] as const,
    lists: () => [...BASE_KEY, 'classes', 'list'] as const,
    list: (params?: GetClassesParams) => [...BASE_KEY, 'classes', 'list', params] as const,
    details: () => [...BASE_KEY, 'classes', 'detail'] as const,
    detail: (id: string) => [...BASE_KEY, 'classes', 'detail', id] as const,
  },
  clients: {
    all: [...BASE_KEY, 'clients'] as const,
    lists: () => [...BASE_KEY, 'clients', 'list'] as const,
    list: (params?: GetClientsParams) => [...BASE_KEY, 'clients', 'list', params] as const,
    details: () => [...BASE_KEY, 'clients', 'detail'] as const,
    detail: (id: string) => [...BASE_KEY, 'clients', 'detail', id] as const,
  },
  instructors: {
    all: [...BASE_KEY, 'instructors'] as const,
    lists: () => [...BASE_KEY, 'instructors', 'list'] as const,
    list: (params?: GetInstructorsParams) => [...BASE_KEY, 'instructors', 'list', params] as const,
    details: () => [...BASE_KEY, 'instructors', 'detail'] as const,
    detail: (id: string) => [...BASE_KEY, 'instructors', 'detail', id] as const,
  },
};

/**
 * Hook to fetch organization statistics
 */
export function useOrganizationStats() {
  return useQuery({
    queryKey: organizationKeys.stats(),
    queryFn: () => OrganizationService.getStats(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook to fetch the current organization's profile
 */
export function useOrganizationProfile() {
  return useQuery({
    queryKey: organizationKeys.all,
    queryFn: () => OrganizationService.getProfile(),
  });
}

/**
 * Hook to fetch organization locations
 */
export function useLocations(params?: GetLocationsParams) {
  return useQuery({
    queryKey: organizationKeys.locations.list(params),
    queryFn: () => OrganizationService.getLocations(params),
  });
}

/**
 * Hook to fetch a single location
 */
export function useLocation(id: string | undefined) {
  return useQuery({
    queryKey: organizationKeys.locations.detail(id || ''),
    queryFn: () => OrganizationService.getLocation(id!),
    enabled: !!id,
  });
}

/**
 * Hook to fetch organization classes
 */
export function useOrgClasses(params?: GetClassesParams) {
  return useQuery({
    queryKey: organizationKeys.classes.list(params),
    queryFn: () => OrganizationService.getClasses(params),
  });
}

/**
 * Hook to fetch organization clients
 */
export function useOrgClients(params?: GetClientsParams) {
  return useQuery({
    queryKey: organizationKeys.clients.list(params),
    queryFn: () => OrganizationService.getClients(params),
  });
}

/**
 * Hook to fetch organization instructors
 */
export function useOrgInstructors(params?: GetInstructorsParams) {
  return useQuery({
    queryKey: organizationKeys.instructors.list(params),
    queryFn: () => OrganizationService.getInstructors(params),
  });
}

