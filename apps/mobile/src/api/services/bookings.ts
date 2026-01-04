import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import { Booking, PaginatedResponse, ClassType } from '../types';

export const BookingsService = {
  /**
   * Get all bookings for current user
   */
  async getBookings(): Promise<PaginatedResponse<Booking>> {
    try {
      const response = await apiClient.get<PaginatedResponse<Booking>>(
        API_CONFIG.ENDPOINTS.BOOKINGS.LIST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get upcoming bookings
   */
  async getUpcomingBookings(): Promise<Booking[]> {
    try {
      const response = await apiClient.get<Booking[]>(
        API_CONFIG.ENDPOINTS.BOOKINGS.UPCOMING
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get past bookings
   */
  async getPastBookings(): Promise<Booking[]> {
    try {
      const response = await apiClient.get<Booking[]>(
        API_CONFIG.ENDPOINTS.BOOKINGS.PAST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get booking details
   */
  async getBookingById(id: string): Promise<Booking> {
    try {
      const response = await apiClient.get<Booking>(
        API_CONFIG.ENDPOINTS.BOOKINGS.DETAIL(id)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Cancel a booking
   */
  async cancelBooking(id: string): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.BOOKINGS.CANCEL(id));
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

const createMockClass = (overrides: Partial<ClassType> = {}): ClassType => ({
  id: '1',
  name: 'Morning Vinyasa',
  type: 'Vinyasa',
  description: 'Energizing flow class',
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
  date: '2026-01-04',
  time: '07:00',
  duration: 60,
  room: 'Studio A',
  level: 'Intermediate',
  capacity: 15,
  booked: 12,
  waitlistCount: 0,
  amenities: [],
  status: 'scheduled',
  ...overrides,
});

const MOCK_UPCOMING_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    classId: '1',
    class: createMockClass({ id: '1', name: 'Morning Vinyasa', date: '2026-01-04', time: '07:00' }),
    userId: '1',
    status: 'confirmed',
    bookedAt: '2026-01-02T10:00:00Z',
  },
  {
    id: 'b2',
    classId: '2',
    class: createMockClass({ id: '2', name: 'Hatha Basics', type: 'Hatha', date: '2026-01-05', time: '10:00', level: 'Beginner', room: 'Studio B' }),
    userId: '1',
    status: 'confirmed',
    bookedAt: '2026-01-02T10:30:00Z',
  },
  {
    id: 'b3',
    classId: '3',
    class: createMockClass({ id: '3', name: 'Evening Restorative', type: 'Restorative', date: '2026-01-06', time: '18:00', level: 'All Levels' }),
    userId: '1',
    status: 'waitlist',
    waitlistPosition: 2,
    bookedAt: '2026-01-02T11:00:00Z',
  },
];

const MOCK_PAST_BOOKINGS: Booking[] = [
  {
    id: 'b4',
    classId: '4',
    class: createMockClass({ id: '4', name: 'Power Yoga', type: 'Power', date: '2026-01-02', time: '08:00', level: 'Advanced' }),
    userId: '1',
    status: 'completed',
    attended: true,
    bookedAt: '2025-12-28T10:00:00Z',
  },
  {
    id: 'b5',
    classId: '5',
    class: createMockClass({ id: '5', name: 'Gentle Flow', date: '2026-01-01', time: '09:00', level: 'Beginner' }),
    userId: '1',
    status: 'completed',
    attended: true,
    bookedAt: '2025-12-27T10:00:00Z',
  },
];

let mockUpcomingBookings = [...MOCK_UPCOMING_BOOKINGS];

export const MockBookingsService = {
  async getBookings(): Promise<PaginatedResponse<Booking>> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const all = [...mockUpcomingBookings, ...MOCK_PAST_BOOKINGS];
    return {
      items: all,
      total: all.length,
      page: 1,
      pageSize: 20,
      totalPages: 1,
    };
  },

  async getUpcomingBookings(): Promise<Booking[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return mockUpcomingBookings;
  },

  async getPastBookings(): Promise<Booking[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return MOCK_PAST_BOOKINGS;
  },

  async getBookingById(id: string): Promise<Booking> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    const all = [...mockUpcomingBookings, ...MOCK_PAST_BOOKINGS];
    const booking = all.find((b) => b.id === id);
    if (!booking) {
      throw { message: 'Booking not found', status: 404 };
    }
    return booking;
  },

  async cancelBooking(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    mockUpcomingBookings = mockUpcomingBookings.filter((b) => b.id !== id);
  },

  // Helper to add a booking (used by classes service)
  addBooking(booking: Booking): void {
    mockUpcomingBookings.push(booking);
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockBookingsService : BookingsService;

