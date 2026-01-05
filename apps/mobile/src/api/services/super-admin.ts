import apiClient from '../client';
import { API_CONFIG } from '../config';
import type { ApiResponse } from '../types';

// Types
export interface PlatformStats {
  totalOrganizations: number;
  totalUsers: number;
  totalLocations: number;
  totalClasses: number;
  totalBookings: number;
  monthlyRevenue: number;
  activeSubscriptions: number;
  newSignups: number;
  revenuePerOrganization: number;
}

export interface PlatformHealth {
  status: 'healthy' | 'degraded' | 'down';
  database: boolean;
  storage: boolean;
  api: boolean;
  uptime: number;
  lastChecked: string;
}

export interface PlatformSettings {
  id: string;
  maintenanceMode: boolean;
  signupEnabled: boolean;
  baseCommission: number;
  supportEmail?: string;
  termsVersion?: string;
  privacyVersion?: string;
}

export interface SuperAdminOrganization {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  totalUsers: number;
  totalLocations: number;
  totalClasses: number;
  subscriptionStatus: 'active' | 'inactive' | 'pending' | 'suspended';
  createdAt: string;
}

export interface GetOrganizationsParams {
  search?: string;
  status?: 'active' | 'inactive' | 'pending' | 'suspended';
  page?: number;
  pageSize?: number;
}

class SuperAdminService {
  /**
   * Get platform statistics
   */
  static async getPlatformStats(): Promise<PlatformStats> {
    const response = await apiClient.get<ApiResponse<PlatformStats>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM_STATS
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch platform stats');
    }

    return response.data.data;
  }

  /**
   * Get platform health status
   */
  static async getPlatformHealth(): Promise<PlatformHealth> {
    const response = await apiClient.get<ApiResponse<PlatformHealth>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM_HEALTH
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch platform health');
    }

    return response.data.data;
  }

  /**
   * Get all organizations
   */
  static async getOrganizations(params?: GetOrganizationsParams): Promise<SuperAdminOrganization[]> {
    const response = await apiClient.get<ApiResponse<{ organizations: SuperAdminOrganization[] }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch organizations');
    }

    return response.data.data.organizations;
  }

  /**
   * Create a new organization
   */
  static async createOrganization(data: any): Promise<SuperAdminOrganization> {
    const response = await apiClient.post<ApiResponse<{ organization: SuperAdminOrganization }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.CREATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create organization');
    }

    return response.data.data.organization;
  }

  /**
   * Update an organization
   */
  static async updateOrganization(id: string, data: any): Promise<SuperAdminOrganization> {
    const response = await apiClient.put<ApiResponse<{ organization: SuperAdminOrganization }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.UPDATE(id),
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update organization');
    }

    return response.data.data.organization;
  }

  /**
   * Delete an organization
   */
  static async deleteOrganization(id: string): Promise<boolean> {
    const response = await apiClient.delete<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.DELETE(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete organization');
    }

    return true;
  }

  /**
   * Get platform settings
   */
  static async getPlatformSettings(): Promise<PlatformSettings> {
    const response = await apiClient.get<ApiResponse<{ settings: PlatformSettings }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM_SETTINGS.GET
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch platform settings');
    }

    return response.data.data.settings;
  }

  /**
   * Update platform settings
   */
  static async updatePlatformSettings(data: Partial<PlatformSettings>): Promise<PlatformSettings> {
    const response = await apiClient.put<ApiResponse<{ settings: PlatformSettings }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM_SETTINGS.UPDATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update platform settings');
    }

    return response.data.data.settings;
  }
}

export default SuperAdminService;

