import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import LocationService, {
  type AdminLocationStats,
  type AdminLocationSettings,
  type LocationClass,
  type LocationClient,
  type LocationStaff,
  type GetLocationClassesParams,
  type GetLocationClientsParams,
  type GetLocationStaffParams,
  type AssignStaffRequest,
} from '../api/services/location';

// Query keys
const LOCATION_ALL = ['location'] as const;
const CLASSES_ALL = [...LOCATION_ALL, 'classes'] as const;
const CLIENTS_ALL = [...LOCATION_ALL, 'clients'] as const;
const STAFF_ALL = [...LOCATION_ALL, 'staff'] as const;

export const locationKeys = {
  all: LOCATION_ALL,
  stats: (locationId?: string) => [...LOCATION_ALL, 'stats', locationId || 'current'] as const,
  profile: (locationId?: string) => [...LOCATION_ALL, 'profile', locationId || 'current'] as const,
  classes: {
    all: CLASSES_ALL,
    lists: () => [...CLASSES_ALL, 'list'] as const,
    list: (params?: GetLocationClassesParams) => [...CLASSES_ALL, 'list', params] as const,
    details: () => [...CLASSES_ALL, 'detail'] as const,
    detail: (id: string) => [...CLASSES_ALL, 'detail', id] as const,
  },
  clients: {
    all: CLIENTS_ALL,
    lists: () => [...CLIENTS_ALL, 'list'] as const,
    list: (params?: GetLocationClientsParams) => [...CLIENTS_ALL, 'list', params] as const,
    details: () => [...CLIENTS_ALL, 'detail'] as const,
    detail: (id: string) => [...CLIENTS_ALL, 'detail', id] as const,
  },
  staff: {
    all: STAFF_ALL,
    lists: () => [...STAFF_ALL, 'list'] as const,
    list: (params?: GetLocationStaffParams) => [...STAFF_ALL, 'list', params] as const,
  },
  settings: (locationId?: string) => [...LOCATION_ALL, 'settings', locationId || 'current'] as const,
};

/**
 * Hook to fetch location statistics
 */
export function useAdminLocationStats(locationId?: string) {
  return useQuery({
    queryKey: locationKeys.stats(locationId),
    queryFn: () => LocationService.getStats(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: true, // LocationService fetches current user's location
  });
}

/**
 * Hook to fetch location profile
 */
export function useLocationProfile(locationId?: string) {
  return useQuery({
    queryKey: locationKeys.profile(locationId),
    queryFn: () => LocationService.getProfile(),
    enabled: true, // LocationService fetches current user's location
  });
}

/**
 * Hook to fetch location classes
 */
export function useLocationClasses(params?: GetLocationClassesParams) {
  return useQuery({
    queryKey: locationKeys.classes.list(params),
    queryFn: () => LocationService.getClasses(params),
  });
}

/**
 * Hook to fetch location clients
 */
export function useLocationClients(params?: GetLocationClientsParams) {
  return useQuery({
    queryKey: locationKeys.clients.list(params),
    queryFn: () => LocationService.getClients(params),
  });
}

/**
 * Hook to fetch location staff
 */
export function useLocationStaff(params?: GetLocationStaffParams) {
  return useQuery({
    queryKey: locationKeys.staff.list(params),
    queryFn: () => LocationService.getStaff(params),
  });
}

/**
 * Hook to fetch location settings
 */
export function useAdminLocationSettings(locationId?: string) {
  return useQuery({
    queryKey: locationKeys.settings(locationId),
    queryFn: () => LocationService.getSettings(),
    enabled: true, // LocationService fetches current user's location
  });
}

/**
 * Hook to update location settings
 */
export function useUpdateAdminLocationSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<AdminLocationSettings>) => LocationService.updateSettings(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: locationKeys.settings() });
      queryClient.invalidateQueries({ queryKey: locationKeys.profile() });
    },
  });
}

/**
 * Hook to assign staff to location
 */
export function useAssignStaff() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignStaffRequest) => LocationService.assignStaff(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: locationKeys.staff.all });
    },
  });
}

