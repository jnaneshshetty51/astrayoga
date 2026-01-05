import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  InstructorClass,
  InstructorEarnings,
  PayoutRecord,
  MarkAttendanceRequest,
} from '../types';

export const InstructorService = {
  /**
   * Get today's classes for instructor
   */
  async getTodayClasses(): Promise<InstructorClass[]> {
    try {
      const response = await apiClient.get<InstructorClass[]>(
        API_CONFIG.ENDPOINTS.INSTRUCTOR.TODAY
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get instructor's weekly schedule
   */
  async getWeeklySchedule(weekStart?: string): Promise<Record<string, InstructorClass[]>> {
    try {
      const response = await apiClient.get<Record<string, InstructorClass[]>>(
        API_CONFIG.ENDPOINTS.INSTRUCTOR.SCHEDULE,
        { params: { weekStart } }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Mark attendance for a class
   */
  async markAttendance(data: MarkAttendanceRequest): Promise<void> {
    try {
      await apiClient.post(
        API_CONFIG.ENDPOINTS.INSTRUCTOR.MARK_ATTENDANCE(data.classId),
        { attendance: data.attendance }
      );
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get earnings summary
   */
  async getEarnings(month?: string): Promise<InstructorEarnings> {
    try {
      const response = await apiClient.get<InstructorEarnings>(
        API_CONFIG.ENDPOINTS.INSTRUCTOR.EARNINGS,
        { params: { month } }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get payout history
   */
  async getPayoutHistory(): Promise<PayoutRecord[]> {
    try {
      const response = await apiClient.get<PayoutRecord[]>(
        API_CONFIG.ENDPOINTS.INSTRUCTOR.PAYOUT_HISTORY
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default InstructorService;

