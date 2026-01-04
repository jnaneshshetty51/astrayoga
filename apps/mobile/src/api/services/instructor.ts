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

// ============= MOCK IMPLEMENTATION =============

const MOCK_TODAY_CLASSES: InstructorClass[] = [
  {
    id: '1',
    name: 'Morning Vinyasa',
    type: 'Vinyasa',
    date: '2026-01-04',
    time: '07:00',
    duration: 60,
    room: 'Studio A',
    status: 'completed',
    totalStudents: 12,
    checkedIn: 10,
    students: [
      { id: 's1', name: 'Priya S.', status: 'present' },
      { id: 's2', name: 'Rahul K.', status: 'present' },
      { id: 's3', name: 'Ananya M.', status: 'present' },
      { id: 's4', name: 'Vikram T.', status: 'absent' },
      { id: 's5', name: 'Neha P.', status: 'present' },
    ],
  },
  {
    id: '2',
    name: 'Hatha Basics',
    type: 'Hatha',
    date: '2026-01-04',
    time: '10:00',
    duration: 45,
    room: 'Studio B',
    status: 'in_progress',
    totalStudents: 8,
    checkedIn: 0,
    students: [
      { id: 's6', name: 'Amit G.', status: 'pending' },
      { id: 's7', name: 'Sneha R.', status: 'pending' },
      { id: 's8', name: 'Karan S.', status: 'pending' },
    ],
  },
  {
    id: '3',
    name: 'Evening Restorative',
    type: 'Restorative',
    date: '2026-01-04',
    time: '18:00',
    duration: 75,
    room: 'Studio A',
    status: 'scheduled',
    totalStudents: 10,
    checkedIn: 0,
    students: [],
  },
];

const MOCK_WEEKLY_SCHEDULE: Record<string, InstructorClass[]> = {
  Mon: [
    { ...MOCK_TODAY_CLASSES[0], date: '2026-01-06' },
    { ...MOCK_TODAY_CLASSES[1], date: '2026-01-06' },
  ],
  Tue: [
    { ...MOCK_TODAY_CLASSES[0], id: 't1', date: '2026-01-07', name: 'Power Flow', type: 'Power', time: '08:00' },
  ],
  Wed: [
    { ...MOCK_TODAY_CLASSES[0], date: '2026-01-08' },
    { ...MOCK_TODAY_CLASSES[2], date: '2026-01-08' },
  ],
  Thu: [],
  Fri: [
    { ...MOCK_TODAY_CLASSES[1], date: '2026-01-10' },
    { ...MOCK_TODAY_CLASSES[0], id: 'f1', date: '2026-01-10', name: 'Yin Yoga', type: 'Yin', time: '17:00' },
  ],
  Sat: [...MOCK_TODAY_CLASSES],
  Sun: [
    { ...MOCK_TODAY_CLASSES[0], id: 'su1', date: '2026-01-05', name: 'Gentle Flow', time: '09:00' },
  ],
};

const MOCK_EARNINGS: InstructorEarnings = {
  currentMonth: 28500,
  previousMonth: 26000,
  pendingPayout: 8500,
  nextPayoutDate: '2026-01-15',
  classBreakdown: [
    { className: 'Morning Vinyasa', count: 8, rate: 1200, total: 9600 },
    { className: 'Hatha Basics', count: 6, rate: 1000, total: 6000 },
    { className: 'Evening Restorative', count: 4, rate: 1200, total: 4800 },
    { className: 'Power Flow', count: 4, rate: 1200, total: 4800 },
  ],
};

const MOCK_PAYOUTS: PayoutRecord[] = [
  {
    id: 'po1',
    amount: 26000,
    classCount: 24,
    period: 'December 2025',
    status: 'completed',
    paidAt: '2025-12-15T00:00:00Z',
  },
  {
    id: 'po2',
    amount: 24500,
    classCount: 22,
    period: 'November 2025',
    status: 'completed',
    paidAt: '2025-11-15T00:00:00Z',
  },
  {
    id: 'po3',
    amount: 27000,
    classCount: 25,
    period: 'October 2025',
    status: 'completed',
    paidAt: '2025-10-15T00:00:00Z',
  },
];

let mockTodayClasses = [...MOCK_TODAY_CLASSES];

export const MockInstructorService = {
  async getTodayClasses(): Promise<InstructorClass[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return [...mockTodayClasses];
  },

  async getWeeklySchedule(_weekStart?: string): Promise<Record<string, InstructorClass[]>> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return { ...MOCK_WEEKLY_SCHEDULE };
  },

  async markAttendance(data: MarkAttendanceRequest): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Update local mock data
    mockTodayClasses = mockTodayClasses.map((cls) => {
      if (cls.id === data.classId) {
        const updatedStudents = cls.students.map((student) => {
          const attendanceUpdate = data.attendance.find(
            (a) => a.studentId === student.id
          );
          if (attendanceUpdate) {
            return { ...student, status: attendanceUpdate.status };
          }
          return student;
        });

        const checkedIn = updatedStudents.filter(
          (s) => s.status === 'present' || s.status === 'late'
        ).length;

        return { ...cls, students: updatedStudents, checkedIn };
      }
      return cls;
    });
  },

  async getEarnings(_month?: string): Promise<InstructorEarnings> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { ...MOCK_EARNINGS };
  },

  async getPayoutHistory(): Promise<PayoutRecord[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [...MOCK_PAYOUTS];
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockInstructorService : InstructorService;

