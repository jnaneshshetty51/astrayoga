import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  Client,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export interface CreateClientRequest {
  name: string;
  phone: string;
  email?: string;
  membershipPlanId?: string;
}

export interface UpdateClientRequest {
  name?: string;
  phone?: string;
  email?: string;
}

export class ClientsService {
  /**
   * Get list of clients
   */
  static async getClients(params?: {
    page?: number;
    pageSize?: number;
    search?: string;
    status?: string;
  }): Promise<PaginatedResponse<Client> | Client[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Client> | Client[]>>(
      API_CONFIG.ENDPOINTS.ADMIN.CLIENTS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch clients');
    }

    return response.data.data;
  }

  /**
   * Get a single client by ID
   */
  static async getClient(id: string): Promise<Client> {
    const response = await apiClient.get<ApiResponse<Client>>(
      API_CONFIG.ENDPOINTS.ADMIN.CLIENTS.UPDATE(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch client');
    }

    return response.data.data;
  }

  /**
   * Create a new client
   */
  static async createClient(data: CreateClientRequest): Promise<Client> {
    const response = await apiClient.post<ApiResponse<Client>>(
      API_CONFIG.ENDPOINTS.ADMIN.CLIENTS.CREATE,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to create client');
    }

    return response.data.data;
  }

  /**
   * Update a client
   */
  static async updateClient(id: string, data: UpdateClientRequest): Promise<Client> {
    const response = await apiClient.put<ApiResponse<Client>>(
      API_CONFIG.ENDPOINTS.ADMIN.CLIENTS.UPDATE(id),
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to update client');
    }

    return response.data.data;
  }

  /**
   * Delete a client
   */
  static async deleteClient(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<ApiResponse<{ message: string }>>(
      API_CONFIG.ENDPOINTS.ADMIN.CLIENTS.DELETE(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to delete client');
    }

    return response.data.data;
  }
}

