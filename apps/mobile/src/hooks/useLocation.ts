import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import LocationService, {
  type LocationStats,
  type LocationSettings,
  type LocationClass,
  type LocationClient,
  type LocationStaff,
  type GetLocationClassesParams,
  type GetLocationClientsParams,
  type GetLocationStaffParams,
  type AssignStaffRequest,
} from '../api/services/location';

// Query keys
export const locationKeys = {
  all: ['location'] as const,
  stats: (locationId?: string) => [...locationKeys.all, 'stats', locationId || 'current'] as const,
  profile: (locationId?: string) => [...locationKeys.all, 'profile', locationId || 'current'] as const,
  classes: {
    all: [...locationKeys.all, 'classes'] as const,
    lists: () => [...locationKeys.classes.all, 'list'] as const,
    list: (params?: GetLocationClassesParams) => [...locationKeys.classes.lists(), params] as const,
    details: () => [...locationKeys.classes.all, 'detail'] as const,
    detail: (id: string) => [...locationKeys.classes.details(), id] as const,
  },
  clients: {
    all: [...locationKeys.all, 'clients'] as const,
    lists: () => [...locationKeys.clients.all, 'list'] as const,
    list: (params?: GetLocationClientsParams) => [...locationKeys.clients.lists(), params] as const,
    details: () => [...locationKeys.clients.all, 'detail'] as const,
    detail: (id: string) => [...locationKeys.clients.details(), id] as const,
  },
  staff: {
    all: [...locationKeys.all, 'staff'] as const,
    lists: () => [...locationKeys.staff.all, 'list'] as const,
    list: (params?: GetLocationStaffParams) => [...locationKeys.staff.lists(), params] as const,
  },
  settings: (locationId?: string) => [...locationKeys.all, 'settings', locationId || 'current'] as const,
};

/**
 * Hook to fetch location statistics
 */
export function useLocationStats(locationId?: string) {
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
export function useLocationSettings(locationId?: string) {
  return useQuery({
    queryKey: locationKeys.settings(locationId),
    queryFn: () => LocationService.getSettings(),
    enabled: true, // LocationService fetches current user's location
  });
}

/**
 * Hook to update location settings
 */
export function useUpdateLocationSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<LocationSettings>) => LocationService.updateSettings(data),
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

