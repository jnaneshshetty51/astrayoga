import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  User,
  UpdateProfileRequest,
  AttendanceStats,
  AttendanceRecord,
  DeleteAccountRequest,
  DeleteAccountResponse,
} from '../types';

export const UserService = {
  /**
   * Get user profile
   */
  async getProfile(): Promise<User> {
    try {
      const response = await apiClient.get<User>(
        API_CONFIG.ENDPOINTS.USER.PROFILE
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Update user profile
   */
  async updateProfile(data: UpdateProfileRequest): Promise<User> {
    try {
      const response = await apiClient.put<User>(
        API_CONFIG.ENDPOINTS.USER.UPDATE_PROFILE,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get attendance history
   */
  async getAttendanceHistory(): Promise<AttendanceRecord[]> {
    try {
      const response = await apiClient.get<AttendanceRecord[]>(
        API_CONFIG.ENDPOINTS.ATTENDANCE.HISTORY
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get attendance stats
   */
  async getAttendanceStats(): Promise<AttendanceStats> {
    try {
      const response = await apiClient.get<AttendanceStats>(
        API_CONFIG.ENDPOINTS.ATTENDANCE.STATS
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Delete user account
   */
  async deleteAccount(data: DeleteAccountRequest): Promise<DeleteAccountResponse> {
    try {
      const response = await apiClient.post<DeleteAccountResponse>(
        API_CONFIG.ENDPOINTS.ACCOUNT.DELETE,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

const MOCK_USER: User = {
  id: '1',
  name: 'Priya Sharma',
  email: 'priya@example.com',
  phone: '9876543210',
  role: 'client',
  membershipType: 'Monthly Unlimited',
  membershipExpiry: '2026-02-15',
  createdAt: '2025-06-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
};

const MOCK_ATTENDANCE_STATS: AttendanceStats = {
  totalClasses: 47,
  attended: 43,
  missed: 4,
  attendanceRate: 91,
  currentStreak: 5,
  longestStreak: 12,
};

const createMockAttendanceRecord = (
  id: string,
  date: string,
  className: string,
  status: 'present' | 'absent'
): AttendanceRecord => ({
  id,
  classId: id,
  class: {
    id,
    name: className,
    type: 'Vinyasa',
    description: '',
    instructor: {
      id: '1',
      name: 'Priya Menon',
      email: 'priya@astrayoga.com',
      phone: '9876543211',
      specializations: ['Vinyasa'],
      rating: 4.9,
      totalStudents: 156,
      yearsExperience: 10,
    },
    date,
    time: '07:00',
    duration: 60,
    room: 'Studio A',
    level: 'Intermediate',
    capacity: 15,
    booked: 12,
    waitlistCount: 0,
    amenities: [],
    status: 'completed',
  },
  userId: '1',
  status,
  markedAt: `${date}T07:00:00Z`,
  markedBy: 'instructor',
});

const MOCK_ATTENDANCE_HISTORY: AttendanceRecord[] = [
  createMockAttendanceRecord('a1', '2026-01-03', 'Morning Vinyasa', 'present'),
  createMockAttendanceRecord('a2', '2026-01-02', 'Hatha Basics', 'present'),
  createMockAttendanceRecord('a3', '2026-01-01', 'Power Flow', 'present'),
  createMockAttendanceRecord('a4', '2025-12-31', 'Evening Restorative', 'present'),
  createMockAttendanceRecord('a5', '2025-12-30', 'Morning Vinyasa', 'absent'),
  createMockAttendanceRecord('a6', '2025-12-28', 'Yin Yoga', 'present'),
  createMockAttendanceRecord('a7', '2025-12-27', 'Hatha Basics', 'present'),
];

export const MockUserService = {
  async getProfile(): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_USER;
  },

  async updateProfile(data: UpdateProfileRequest): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      ...MOCK_USER,
      ...data,
      updatedAt: new Date().toISOString(),
    };
  },

  async getAttendanceHistory(): Promise<AttendanceRecord[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return MOCK_ATTENDANCE_HISTORY;
  },

  async getAttendanceStats(): Promise<AttendanceStats> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return MOCK_ATTENDANCE_STATS;
  },

  async deleteAccount(data: DeleteAccountRequest): Promise<DeleteAccountResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Account deletion requested:', data);
    return {
      success: true,
      message: 'Your account has been deleted successfully.',
    };
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockUserService : UserService;

