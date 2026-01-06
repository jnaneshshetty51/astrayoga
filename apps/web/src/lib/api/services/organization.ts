import apiClient from '../client';
import { API_CONFIG } from '../config';

export interface OrganizationStats {
    totalLocations: number;
    activeLocations: number;
    totalClients: number;
    totalInstructors: number;
    totalClasses: number;
    totalBookings: number;
    monthlyRevenue: number;
    revenueGrowth: number;
    retentionCohorts?: Array<{
        month: string;
        total: number;
        retention: number[];
    }>;
}

export interface OwnerDashboardStats {
    todaysClassCount: number;
    expectedRevenue: number;
    activeInstructors: number;
    pendingDues: number;
    pendingDuesCount: number;
    weeklyRevenue: number;
    revenueGrowth?: number;
    projectedMonthlyRevenue?: number;
    isPremium?: boolean;
    retentionCohorts?: Array<{
        month: string;
        total: number;
        retention: number[];
    }>;
}

export interface OrganizationLocation {
    id: string;
    name: string;
    city: string | null;
    isActive: boolean;
    revenue: number;
    clients: number;
    classesCount: number;
    status: string; // Map from isActive
    instructors: number; // Placeholder/Estimated
}

export interface OrganizationProfile {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    isActive: boolean;
}

export const OrganizationService = {
    /**
     * Get statistics for the current organization
     */
    getStats: async (): Promise<OrganizationStats> => {
        const response = await apiClient.get<{ success: boolean; stats: OrganizationStats }>(API_CONFIG.ENDPOINTS.ORGANIZATION.STATS);
        return response.data.stats;
    },

    /**
     * Get dashboard summary for the current organization
     */
    getDashboardStats: async (): Promise<OwnerDashboardStats> => {
        const response = await apiClient.get<{ success: boolean; stats: OwnerDashboardStats }>(API_CONFIG.ENDPOINTS.ORGANIZATION.DASHBOARD_STATS);
        return response.data.stats;
    },

    /**
     * Get locations for the current organization
     */
    getLocations: async (): Promise<OrganizationLocation[]> => {
        const response = await apiClient.get<{ success: boolean; locations: any[] }>(API_CONFIG.ENDPOINTS.ORGANIZATION.LOCATIONS);
        return response.data.locations.map(loc => ({
            ...loc,
            status: loc.isActive ? 'active' : 'inactive',
            instructors: 0, // Not provided by simplified endpoint yet
        }));
    },

    /**
     * Get organization profile
     */
    getProfile: async (): Promise<OrganizationProfile> => {
        const response = await apiClient.get<{ success: boolean; organization: OrganizationProfile }>(API_CONFIG.ENDPOINTS.ORGANIZATION.PROFILE);
        return response.data.organization;
    },

    /**
     * Start a 7-day free trial for the organization
     */
    startTrial: async (): Promise<{ success: boolean; trialEndAt: string }> => {
        const response = await apiClient.post<{ success: boolean; message: string; trialEndAt: string }>(
            API_CONFIG.ENDPOINTS.AUTH.START_TRIAL
        );
        return {
            success: response.data.success,
            trialEndAt: response.data.trialEndAt
        };
    },
};
