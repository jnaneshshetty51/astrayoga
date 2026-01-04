import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  Attendance,
  AttendanceStats,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export class AttendanceService {
  /**
   * Get attendance history
   */
  static async getAttendanceHistory(params?: {
    page?: number;
    pageSize?: number;
    startDate?: string;
    endDate?: string;
  }): Promise<PaginatedResponse<Attendance> | Attendance[]> {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Attendance> | Attendance[]>>(
      API_CONFIG.ENDPOINTS.ATTENDANCE.HISTORY,
      { params }
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch attendance history');
    }

    return response.data.data;
  }

  /**
   * Get attendance statistics
   */
  static async getAttendanceStats(): Promise<AttendanceStats> {
    const response = await apiClient.get<ApiResponse<AttendanceStats>>(
      API_CONFIG.ENDPOINTS.ATTENDANCE.STATS
    );

    if (response.data.success === false) {
      throw new Error(response.data.message || 'Failed to fetch attendance statistics');
    }

    return response.data.data;
  }
}

