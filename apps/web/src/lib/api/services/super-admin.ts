import apiClient from '../client';
import { API_CONFIG } from '../config';
import type { ApiResponse, PaginatedResponse } from '../types';

// Types
export interface Organization {
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  _count?: {
    users: number;
    locations: number;
    classes: number;
  };
  locations?: Array<{
    id: string;
    name: string;
    city?: string | null;
  }>;
}

export interface PlatformStats {
  totalOrganizations: number;
  activeOrganizations: number;
  totalClients: number;
  totalClasses: number;
  totalBookings: number;
  totalRevenue: number;
  revenueThisPeriod: number;
  avgRevenuePerOrg: number;
  avgClientsPerOrg: number;
  newSignupsThisMonth: number;
  retentionCohorts?: Array<{
    month: string;
    total: number;
    retention: number[];
  }>;
}

export interface PlatformSettings {
  id: string;
  maintenanceMode: boolean;
  signupEnabled: boolean;
  baseCommission: number;
  supportEmail?: string | null;
  termsVersion?: string | null;
  privacyVersion?: string | null;
  updatedAt: string;
}

export interface PlatformHealth {
  status: 'healthy' | 'unhealthy';
  timestamp: string;
  services: {
    database: {
      status: string;
      organizations?: number;
      users?: number;
    };
    api: {
      status: string;
    };
  };
}

export interface SuperAdminPayment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  status: string;
  mode: string;
  razorpayOrderId?: string | null;
  razorpayPaymentId?: string | null;
  description?: string | null;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    organization?: {
      id: string;
      name: string;
    } | null;
  };
}

export interface Subscription {
  id: string;
  organization: {
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
  };
  status: 'active' | 'inactive' | 'pending' | 'suspended';
  locations: number;
  clients: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  resource: string;
  action: string;
  details: string;
  organization: string;
  user?: string;
  userRole?: string;
}

export interface OrganizationListParams {
  search?: string;
  status?: 'active' | 'inactive' | 'pending' | 'suspended' | 'all';
  page?: number;
  limit?: number;
}

export interface PaymentListParams {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface AuditLogParams {
  action?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface UpdateOrganizationData {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
  isActive?: boolean;
}

export interface UpdatePlatformSettingsData {
  maintenanceMode?: boolean;
  signupEnabled?: boolean;
  baseCommission?: number;
  supportEmail?: string;
  termsVersion?: string;
  privacyVersion?: string;
}

export class SuperAdminService {
  // Organizations
  static async getOrganizations(params?: OrganizationListParams): Promise<PaginatedResponse<Organization>> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Organization>>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch organizations');
    }

    return response.data.data;
  }

  static async getOrganization(id: string): Promise<Organization> {
    const response = await apiClient.get<ApiResponse<{ organization: Organization }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.DETAIL(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch organization');
    }

    return response.data.data.organization;
  }

  static async updateOrganization(id: string, data: UpdateOrganizationData): Promise<Organization> {
    const response = await apiClient.put<ApiResponse<{ organization: Organization }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.UPDATE(id),
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to update organization');
    }

    return response.data.data.organization;
  }

  static async deleteOrganization(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<ApiResponse<{ message: string }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.ORGANIZATIONS.DELETE(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to delete organization');
    }

    return response.data.data;
  }

  // Platform Stats
  static async getPlatformStats(timeRange?: '7d' | '30d' | '90d' | '1y'): Promise<PlatformStats> {
    const response = await apiClient.get<ApiResponse<{ stats: PlatformStats }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM.STATS,
      { params: { timeRange } }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch platform stats');
    }

    return response.data.data.stats;
  }

  static async getPlatformHealth(): Promise<PlatformHealth> {
    const response = await apiClient.get<ApiResponse<{ health: PlatformHealth }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM.HEALTH
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch platform health');
    }

    return response.data.data.health;
  }

  // Platform Settings
  static async getPlatformSettings(): Promise<PlatformSettings> {
    const response = await apiClient.get<ApiResponse<{ settings: PlatformSettings }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM.SETTINGS
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch platform settings');
    }

    return response.data.data.settings;
  }

  static async updatePlatformSettings(data: UpdatePlatformSettingsData): Promise<PlatformSettings> {
    const response = await apiClient.put<ApiResponse<{ settings: PlatformSettings }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PLATFORM.SETTINGS,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to update platform settings');
    }

    return response.data.data.settings;
  }

  // Payments
  static async getAllPayments(params?: PaymentListParams): Promise<PaginatedResponse<SuperAdminPayment>> {
    const response = await apiClient.get<ApiResponse<{ payments: SuperAdminPayment[]; pagination?: any }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.PAYMENTS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch payments');
    }

    const data = response.data.data;
    const pagination = data.pagination || {};

    return {
      items: data.payments || [],
      total: pagination.total || data.payments?.length || 0,
      page: pagination.page || 1,
      pageSize: pagination.limit || pagination.pageSize || 50,
      totalPages: pagination.totalPages || Math.ceil((pagination.total || data.payments?.length || 0) / (pagination.limit || 50)),
    };
  }

  // Subscriptions
  static async getSubscriptions(params?: { status?: string }): Promise<Subscription[]> {
    const response = await apiClient.get<ApiResponse<{ subscriptions: Subscription[] }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.SUBSCRIPTIONS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch subscriptions');
    }

    return response.data.data.subscriptions;
  }

  // Audit Logs
  static async getAuditLogs(params?: AuditLogParams): Promise<PaginatedResponse<AuditLog>> {
    const response = await apiClient.get<ApiResponse<{ logs: AuditLog[]; pagination?: any }>>(
      API_CONFIG.ENDPOINTS.SUPER_ADMIN.AUDIT_LOGS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch audit logs');
    }

    const data = response.data.data;
    const pagination = data.pagination || {};

    return {
      items: data.logs || [],
      total: pagination.total || data.logs?.length || 0,
      page: pagination.page || 1,
      pageSize: pagination.limit || pagination.pageSize || 50,
      totalPages: pagination.totalPages || Math.ceil((pagination.total || data.logs?.length || 0) / (pagination.limit || 50)),
    };
  }
}

