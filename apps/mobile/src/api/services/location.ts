import apiClient from '../client';
import { API_CONFIG } from '../config';
import type { ApiResponse } from '../types';

// Types
export interface AdminLocationStats {
  totalClasses: number;
  totalClients: number;
  totalStaff: number;
  todayClasses: number;
  upcomingClasses: number;
  monthlyRevenue: number;
  attendanceRate: number;
  activeMemberships: number;
}

export interface LocationClass {
  id: string;
  name: string;
  instructor: {
    id: string;
    name: string;
  };
  date: string;
  time: string;
  booked: number;
  capacity: number;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
}

export interface LocationClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipStatus: 'active' | 'expired' | 'cancelled';
  totalBookings: number;
  lastVisit: string;
}

export interface LocationStaff {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  assignedAt: string;
  isActive: boolean;
}

export interface AdminLocationSettings {
  id: string;
  name: string;
  address?: string;
  city?: string;
  phone?: string;
  email?: string;
  operatingHours?: {
    [key: string]: {
      open: string;
      close: string;
      isOpen: boolean;
    };
  };
  amenities?: string[];
  isActive: boolean;
}

export interface GetLocationClassesParams {
  filter?: 'all' | 'upcoming' | 'today' | 'past';
  instructorId?: string;
  page?: number;
  pageSize?: number;
}

export interface GetLocationClientsParams {
  search?: string;
  membershipStatus?: 'active' | 'expired' | 'cancelled';
  page?: number;
  pageSize?: number;
}

export interface GetLocationStaffParams {
  role?: string;
  isActive?: boolean;
}

export interface AssignStaffRequest {
  userId: string;
  role: string;
}

class LocationService {
  /**
   * Get location statistics
   */
  static async getStats(): Promise<AdminLocationStats> {
    const response = await apiClient.get<ApiResponse<AdminLocationStats>>(
      API_CONFIG.ENDPOINTS.LOCATION.STATS
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch location stats');
    }

    return response.data.data;
  }

  /**
   * Get location profile/info
   */
  static async getProfile(): Promise<AdminLocationSettings> {
    const response = await apiClient.get<ApiResponse<{ location: AdminLocationSettings }>>(
      API_CONFIG.ENDPOINTS.LOCATION.PROFILE
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch location profile');
    }

    return response.data.data.location;
  }

  /**
   * Get location classes
   */
  static async getClasses(params?: GetLocationClassesParams): Promise<LocationClass[]> {
    const response = await apiClient.get<ApiResponse<{ classes: LocationClass[] }>>(
      API_CONFIG.ENDPOINTS.LOCATION.CLASSES.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch classes');
    }

    return response.data.data.classes;
  }

  /**
   * Create a new class at this location
   */
  static async createClass(data: any): Promise<LocationClass> {
    const response = await apiClient.post<ApiResponse<{ class: LocationClass }>>(
      API_CONFIG.ENDPOINTS.LOCATION.CLASSES.CREATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create class');
    }

    return response.data.data.class;
  }

  /**
   * Update a class at this location
   */
  static async updateClass(id: string, data: any): Promise<LocationClass> {
    const response = await apiClient.put<ApiResponse<{ class: LocationClass }>>(
      API_CONFIG.ENDPOINTS.LOCATION.CLASSES.UPDATE(id),
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update class');
    }

    return response.data.data.class;
  }

  /**
   * Delete a class from this location
   */
  static async deleteClass(id: string): Promise<boolean> {
    const response = await apiClient.delete<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.LOCATION.CLASSES.DELETE(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete class');
    }

    return true;
  }

  /**
   * Get location clients
   */
  static async getClients(params?: GetLocationClientsParams): Promise<LocationClient[]> {
    const response = await apiClient.get<ApiResponse<{ clients: LocationClient[] }>>(
      API_CONFIG.ENDPOINTS.LOCATION.CLIENTS.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch clients');
    }

    return response.data.data.clients;
  }

  /**
   * Get location staff
   */
  static async getStaff(params?: GetLocationStaffParams): Promise<LocationStaff[]> {
    const response = await apiClient.get<ApiResponse<{ staff: LocationStaff[] }>>(
      API_CONFIG.ENDPOINTS.LOCATION.STAFF.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch staff');
    }

    return response.data.data.staff;
  }

  /**
   * Get location settings
   */
  static async getSettings(): Promise<AdminLocationSettings> {
    const response = await apiClient.get<ApiResponse<{ settings: AdminLocationSettings }>>(
      API_CONFIG.ENDPOINTS.LOCATION.SETTINGS.GET
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch settings');
    }

    return response.data.data.settings;
  }

  /**
   * Update location settings
   */
  static async updateSettings(data: Partial<AdminLocationSettings>): Promise<AdminLocationSettings> {
    const response = await apiClient.put<ApiResponse<{ settings: AdminLocationSettings }>>(
      API_CONFIG.ENDPOINTS.LOCATION.SETTINGS.UPDATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update settings');
    }

    return response.data.data.settings;
  }

  /**
   * Assign staff to location
   */
  static async assignStaff(data: AssignStaffRequest): Promise<LocationStaff> {
    const response = await apiClient.post<ApiResponse<{ staff: LocationStaff }>>(
      API_CONFIG.ENDPOINTS.LOCATION.STAFF.ASSIGN,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to assign staff');
    }

    return response.data.data.staff;
  }

  /**
   * Remove staff from location
   */
  static async removeStaff(userId: string): Promise<boolean> {
    const response = await apiClient.delete<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.LOCATION.STAFF.REMOVE(userId)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to remove staff');
    }

    return true;
  }
}

export default LocationService;

// Mock service for development
export const MockLocationService = {
  getStats: async (): Promise<AdminLocationStats> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      totalClasses: 24,
      totalClients: 156,
      totalStaff: 5,
      todayClasses: 8,
      upcomingClasses: 16,
      monthlyRevenue: 45000,
      attendanceRate: 85,
      activeMemberships: 120,
    };
  },
  getProfile: async (): Promise<AdminLocationSettings> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      id: '1',
      name: 'Yoga Studio Downtown',
      address: '123 Main Street',
      city: 'Mumbai',
      phone: '+91 98765 43210',
      email: 'downtown@yogastudio.com',
      isActive: true,
    };
  },
  getClasses: async (): Promise<LocationClass[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
  getClients: async (): Promise<LocationClient[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
  getStaff: async (): Promise<LocationStaff[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
  getSettings: async (): Promise<AdminLocationSettings> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      id: '1',
      name: 'Yoga Studio Downtown',
      isActive: true,
    };
  },
  updateSettings: async (data: Partial<AdminLocationSettings>): Promise<AdminLocationSettings> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      id: '1',
      name: data.name || 'Yoga Studio Downtown',
      isActive: data.isActive ?? true,
    };
  },
  assignStaff: async (data: AssignStaffRequest): Promise<LocationStaff> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    throw new Error('Not implemented');
  },
};

