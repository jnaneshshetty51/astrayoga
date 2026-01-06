import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  Instructor,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export interface CreateInstructorRequest {
  name: string;
  email: string;
  phone: string;
  bio?: string;
  specializations?: string[];
}

export interface UpdateInstructorRequest {
  name?: string;
  email?: string;
  phone?: string;
  bio?: string;
  specializations?: string[];
}

export class InstructorsService {
  /**
   * Get list of instructors
   */
  static async getInstructors(params?: {
    page?: number;
    pageSize?: number;
    search?: string;
  }): Promise<PaginatedResponse<Instructor> | Instructor[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Instructor> | Instructor[]>>(
      API_CONFIG.ENDPOINTS.ADMIN.INSTRUCTORS.LIST,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch instructors');
    }

    return response.data.data;
  }

  /**
   * Get a single instructor by ID
   */
  static async getInstructor(id: string): Promise<Instructor> {
    const response = await apiClient.get<ApiResponse<Instructor>>(
      API_CONFIG.ENDPOINTS.ADMIN.INSTRUCTORS.UPDATE(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch instructor');
    }

    return response.data.data;
  }

  /**
   * Create a new instructor
   */
  static async createInstructor(data: CreateInstructorRequest): Promise<Instructor> {
    const response = await apiClient.post<ApiResponse<Instructor>>(
      API_CONFIG.ENDPOINTS.ADMIN.INSTRUCTORS.CREATE,
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to create instructor');
    }

    return response.data.data;
  }

  /**
   * Update an instructor
   */
  static async updateInstructor(id: string, data: UpdateInstructorRequest): Promise<Instructor> {
    const response = await apiClient.put<ApiResponse<Instructor>>(
      API_CONFIG.ENDPOINTS.ADMIN.INSTRUCTORS.UPDATE(id),
      data
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to update instructor');
    }

    return response.data.data;
  }

  /**
   * Delete an instructor
   */
  static async deleteInstructor(id: string): Promise<{ message: string }> {
    const response = await apiClient.delete<ApiResponse<{ message: string }>>(
      API_CONFIG.ENDPOINTS.ADMIN.INSTRUCTORS.DELETE(id)
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to delete instructor');
    }

    return response.data.data;
  }

  /**
   * Get dashboard stats for the current instructor
   */
  static async getDashboardStats(): Promise<{
    todaysClassCount: number;
    weeklyClassCount: number;
    weeklyEarnings: number;
    performance: {
      rating: number;
      totalReviews: number;
      reliability: number;
      popularity: number;
    };
    recentReviews?: any[];
  }> {
    const response = await apiClient.get<ApiResponse<any>>(
      API_CONFIG.ENDPOINTS.INSTRUCTOR.DASHBOARD_STATS
    );
    return response.data.data;
  }

  /**
   * Student Notes
   */
  static async getStudentNotes(studentId: string): Promise<any[]> {
    const response = await apiClient.get<ApiResponse<any[]>>(
      `/api/instructors/student-notes/${studentId}`
    );
    return response.data.data;
  }

  static async addStudentNote(studentId: string, content: string): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(
      `/api/instructors/student-notes/${studentId}`,
      { content }
    );
    return response.data.data;
  }

  /**
   * Substitute Marketplace
   */
  static async getSubstituteRequests(): Promise<any[]> {
    const response = await apiClient.get<ApiResponse<any[]>>(
      '/api/instructors/substitute-requests'
    );
    return response.data.data;
  }

  static async createSubstituteRequest(classId: string, reason: string): Promise<any> {
    const response = await apiClient.post<ApiResponse<any>>(
      '/api/instructors/substitute-requests',
      { classId, reason }
    );
    return response.data.data;
  }

  /**
   * Branding & Marketing
   */
  static async getSocialMediaPack(): Promise<any> {
    const response = await apiClient.get<ApiResponse<any>>(
      '/api/instructors/social-pack'
    );
    return response.data.data;
  }
}


