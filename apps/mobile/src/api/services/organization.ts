import apiClient from '../client';
import { API_CONFIG } from '../config';
import type { ApiResponse } from '../types';

// Types
export interface OrganizationStats {
  totalLocations: number;
  totalClasses: number;
  totalClients: number;
  totalInstructors: number;
  monthlyRevenue: number;
  activeMemberships: number;
  todayClasses: number;
  pendingBookings: number;
}

export interface Location {
  id: string;
  name: string;
  address?: string;
  city?: string;
  phone?: string;
  email?: string;
  isActive: boolean;
  totalClasses?: number;
  totalClients?: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationClass {
  id: string;
  name: string;
  instructor: {
    id: string;
    name: string;
  };
  date: string;
  time: string;
  location: {
    id: string;
    name: string;
  };
  booked: number;
  capacity: number;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
}

export interface OrganizationClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipStatus: 'active' | 'expired' | 'cancelled';
  totalBookings: number;
  lastVisit: string;
}

export interface OrganizationInstructor {
  id: string;
  name: string;
  email: string;
  phone: string;
  rating: number;
  totalClasses: number;
  totalStudents: number;
  status: 'active' | 'inactive';
  specializations: string[];
}

export interface GetLocationsParams {
  isActive?: boolean;
}

export interface GetClassesParams {
  filter?: 'all' | 'upcoming' | 'past';
  locationId?: string;
  instructorId?: string;
  page?: number;
  pageSize?: number;
}

export interface GetClientsParams {
  search?: string;
  membershipStatus?: 'active' | 'expired' | 'cancelled';
  page?: number;
  pageSize?: number;
}

export interface GetInstructorsParams {
  search?: string;
  status?: 'active' | 'inactive';
  page?: number;
  pageSize?: number;
}

class OrganizationService {
  /**
   * Get organization statistics
   */
  static async getStats(): Promise<OrganizationStats> {
    const response = await apiClient.get<ApiResponse<OrganizationStats>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.STATS
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch organization stats');
    }

    return response.data.data;
  }

  /**
   * Get organization profile
   */
  static async getProfile(): Promise<any> {
    const response = await apiClient.get<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.PROFILE
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch organization profile');
    }

    return response.data.data;
  }

  /**
   * Get all locations
   */
  static async getLocations(params?: GetLocationsParams): Promise<Location[]> {
    const response = await apiClient.get<ApiResponse<{ locations: Location[] }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.LOCATIONS.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch locations');
    }

    return response.data.data.locations;
  }

  /**
   * Get location by ID
   */
  static async getLocation(id: string): Promise<Location> {
    const response = await apiClient.get<ApiResponse<{ location: Location }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.LOCATIONS.DETAIL(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch location');
    }

    return response.data.data.location;
  }

  /**
   * Create a new location
   */
  static async createLocation(data: Partial<Location>): Promise<Location> {
    const response = await apiClient.post<ApiResponse<{ location: Location }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.LOCATIONS.CREATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create location');
    }

    return response.data.data.location;
  }

  /**
   * Update an existing location
   */
  static async updateLocation(id: string, data: Partial<Location>): Promise<Location> {
    const response = await apiClient.put<ApiResponse<{ location: Location }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.LOCATIONS.UPDATE(id),
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update location');
    }

    return response.data.data.location;
  }

  /**
   * Delete a location
   */
  static async deleteLocation(id: string): Promise<boolean> {
    const response = await apiClient.delete<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.LOCATIONS.DELETE(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete location');
    }

    return true;
  }

  /**
   * Get all classes
   */
  static async getClasses(params?: GetClassesParams): Promise<OrganizationClass[]> {
    const response = await apiClient.get<ApiResponse<{ classes: OrganizationClass[] }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.CLASSES.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch classes');
    }

    return response.data.data.classes;
  }

  /**
   * Create a new class
   */
  static async createClass(data: any): Promise<OrganizationClass> {
    const response = await apiClient.post<ApiResponse<{ class: OrganizationClass }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.CLASSES.CREATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create class');
    }

    return response.data.data.class;
  }

  /**
   * Update an existing class
   */
  static async updateClass(id: string, data: any): Promise<OrganizationClass> {
    const response = await apiClient.put<ApiResponse<{ class: OrganizationClass }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.CLASSES.UPDATE(id),
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update class');
    }

    return response.data.data.class;
  }

  /**
   * Delete a class
   */
  static async deleteClass(id: string): Promise<boolean> {
    const response = await apiClient.delete<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.CLASSES.DELETE(id)
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to delete class');
    }

    return true;
  }

  /**
   * Get all clients
   */
  static async getClients(params?: GetClientsParams): Promise<OrganizationClient[]> {
    const response = await apiClient.get<ApiResponse<{ clients: OrganizationClient[] }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.CLIENTS.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch clients');
    }

    return response.data.data.clients;
  }

  /**
   * Get all instructors
   */
  static async getInstructors(params?: GetInstructorsParams): Promise<OrganizationInstructor[]> {
    const response = await apiClient.get<ApiResponse<{ instructors: OrganizationInstructor[] }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.INSTRUCTORS.LIST,
      { params }
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to fetch instructors');
    }

    return response.data.data.instructors;
  }

  /**
   * Create an instructor account
   */
  static async createInstructor(data: any): Promise<OrganizationInstructor> {
    const response = await apiClient.post<ApiResponse<{ instructor: OrganizationInstructor }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.INSTRUCTORS.CREATE,
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to create instructor');
    }

    return response.data.data.instructor;
  }

  /**
   * Update instructor information
   */
  static async updateInstructor(id: string, data: any): Promise<OrganizationInstructor> {
    const response = await apiClient.put<ApiResponse<{ instructor: OrganizationInstructor }>>(
      API_CONFIG.ENDPOINTS.ORGANIZATION.INSTRUCTORS.UPDATE(id),
      data
    );

    if (!response.data.success) {
      throw new Error(response.data.message || 'Failed to update instructor');
    }

    return response.data.data.instructor;
  }
}

export default OrganizationService;

// Mock service for development
export const MockOrganizationService = {
  getStats: async (): Promise<OrganizationStats> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      totalLocations: 3,
      totalClasses: 48,
      totalClients: 485,
      totalInstructors: 12,
      monthlyRevenue: 95000,
      activeMemberships: 342,
      todayClasses: 8,
      pendingBookings: 5,
    };
  },
  getLocations: async (): Promise<Location[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
  getLocation: async (id: string): Promise<Location> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    throw new Error('Location not found');
  },
  getClasses: async (): Promise<OrganizationClass[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
  getClients: async (): Promise<OrganizationClient[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
  getInstructors: async (): Promise<OrganizationInstructor[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [];
  },
};

