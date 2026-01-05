import { useQuery } from '@tanstack/react-query';
import { OrganizationService } from '@/lib/api/services/organization';

export const organizationKeys = {
    all: ['organization'] as const,
    stats: () => [...organizationKeys.all, 'stats'] as const,
    dashboardStats: () => [...organizationKeys.all, 'dashboard-stats'] as const,
    locations: () => [...organizationKeys.all, 'locations'] as const,
    profile: () => [...organizationKeys.all, 'profile'] as const,
};

/**
 * Hook to fetch organization statistics
 */
export function useOrganizationStats() {
    return useQuery({
        queryKey: organizationKeys.stats(),
        queryFn: () => OrganizationService.getStats(),
    });
}

/**
 * Hook to fetch owner dashboard statistics
 */
export function useOwnerDashboardStats() {
    return useQuery({
        queryKey: organizationKeys.dashboardStats(),
        queryFn: () => OrganizationService.getDashboardStats(),
    });
}

/**
 * Hook to fetch organization locations
 */
export function useOrganizationLocations() {
    return useQuery({
        queryKey: organizationKeys.locations(),
        queryFn: () => OrganizationService.getLocations(),
    });
}

/**
 * Hook to fetch organization profile
 */
export function useOrganizationProfile() {
    return useQuery({
        queryKey: organizationKeys.profile(),
        queryFn: () => OrganizationService.getProfile(),
    });
}
