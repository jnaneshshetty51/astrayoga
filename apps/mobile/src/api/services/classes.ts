import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  ClassType,
  ClassListParams,
  Booking,
  BookClassRequest,
  BookClassResponse,
  PaginatedResponse,
} from '../types';

export const ClassesService = {
  /**
   * Get list of classes with filters
   */
  async getClasses(params?: ClassListParams): Promise<PaginatedResponse<ClassType>> {
    try {
      const response = await apiClient.get<PaginatedResponse<ClassType>>(
        API_CONFIG.ENDPOINTS.CLASSES.LIST,
        { params }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get class details by ID
   */
  async getClassById(id: string): Promise<ClassType> {
    try {
      const response = await apiClient.get<ClassType>(
        API_CONFIG.ENDPOINTS.CLASSES.DETAIL(id)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Book a class
   */
  async bookClass(classId: string): Promise<BookClassResponse> {
    try {
      const response = await apiClient.post<BookClassResponse>(
        API_CONFIG.ENDPOINTS.CLASSES.BOOK(classId)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Cancel a booking
   */
  async cancelBooking(classId: string): Promise<void> {
    try {
      await apiClient.post(API_CONFIG.ENDPOINTS.CLASSES.CANCEL(classId));
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Join waitlist for a full class
   */
  async joinWaitlist(classId: string): Promise<{ position: number }> {
    try {
      const response = await apiClient.post<{ position: number }>(
        API_CONFIG.ENDPOINTS.CLASSES.WAITLIST(classId)
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Leave waitlist
   */
  async leaveWaitlist(classId: string): Promise<void> {
    try {
      await apiClient.delete(API_CONFIG.ENDPOINTS.CLASSES.WAITLIST(classId));
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

const MOCK_CLASSES: ClassType[] = [
  {
    id: '1',
    name: 'Morning Vinyasa',
    type: 'Vinyasa',
    description: 'Start your day with an energizing vinyasa flow. This class links breath with movement through a series of poses, building strength, flexibility, and focus.',
    instructor: {
      id: '1',
      name: 'Priya Menon',
      email: 'priya@astrayoga.com',
      phone: '9876543211',
      bio: '10+ years experience in Vinyasa and Hatha yoga',
      specializations: ['Vinyasa', 'Hatha', 'Restorative'],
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
    amenities: ['Yoga mats provided', 'Water available', 'Air conditioned'],
    status: 'scheduled',
  },
  {
    id: '2',
    name: 'Hatha Basics',
    type: 'Hatha',
    description: 'A gentle introduction to yoga fundamentals. Perfect for beginners or those looking for a slower-paced practice.',
    instructor: {
      id: '2',
      name: 'Rahul Kumar',
      email: 'rahul@astrayoga.com',
      phone: '9876543212',
      bio: '5 years experience specializing in beginner yoga',
      specializations: ['Hatha', 'Gentle Flow'],
      rating: 4.7,
      totalStudents: 98,
      yearsExperience: 5,
    },
    date: '2026-01-04',
    time: '09:00',
    duration: 45,
    room: 'Studio B',
    level: 'Beginner',
    capacity: 12,
    booked: 8,
    waitlistCount: 0,
    amenities: ['Yoga mats provided', 'Props available', 'Air conditioned'],
    status: 'scheduled',
  },
  {
    id: '3',
    name: 'Power Flow',
    type: 'Power',
    description: 'An intense, fitness-based approach to vinyasa yoga. Build strength and stamina while finding your edge.',
    instructor: {
      id: '3',
      name: 'Vikram Thakur',
      email: 'vikram@astrayoga.com',
      phone: '9876543213',
      bio: 'Former athlete turned yoga instructor',
      specializations: ['Power Yoga', 'Vinyasa', 'Athletic Yoga'],
      rating: 4.8,
      totalStudents: 134,
      yearsExperience: 7,
    },
    date: '2026-01-04',
    time: '11:00',
    duration: 60,
    room: 'Studio A',
    level: 'Advanced',
    capacity: 15,
    booked: 15,
    waitlistCount: 3,
    amenities: ['Yoga mats provided', 'Water available', 'Air conditioned'],
    status: 'scheduled',
  },
  {
    id: '4',
    name: 'Lunch Stretch',
    type: 'Restorative',
    description: 'A short midday practice to release tension and reset your energy.',
    instructor: {
      id: '4',
      name: 'Ananya Sharma',
      email: 'ananya@astrayoga.com',
      phone: '9876543214',
      bio: 'Specializing in restorative and yin yoga',
      specializations: ['Restorative', 'Yin', 'Meditation'],
      rating: 4.9,
      totalStudents: 112,
      yearsExperience: 8,
    },
    date: '2026-01-04',
    time: '12:30',
    duration: 30,
    room: 'Studio B',
    level: 'All Levels',
    capacity: 10,
    booked: 4,
    waitlistCount: 0,
    amenities: ['Yoga mats provided', 'Blankets available', 'Air conditioned'],
    status: 'scheduled',
  },
  {
    id: '5',
    name: 'Evening Yin',
    type: 'Yin',
    description: 'A slow-paced style with poses held for longer periods. Perfect for unwinding after a long day.',
    instructor: {
      id: '1',
      name: 'Priya Menon',
      email: 'priya@astrayoga.com',
      phone: '9876543211',
      bio: '10+ years experience in Vinyasa and Hatha yoga',
      specializations: ['Vinyasa', 'Hatha', 'Restorative'],
      rating: 4.9,
      totalStudents: 156,
      yearsExperience: 10,
    },
    date: '2026-01-04',
    time: '18:00',
    duration: 75,
    room: 'Studio A',
    level: 'All Levels',
    capacity: 12,
    booked: 10,
    waitlistCount: 0,
    amenities: ['Yoga mats provided', 'Props available', 'Dim lighting', 'Air conditioned'],
    status: 'scheduled',
  },
];

let mockBookings: Booking[] = [];

export const MockClassesService = {
  async getClasses(params?: ClassListParams): Promise<PaginatedResponse<ClassType>> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    let filtered = [...MOCK_CLASSES];

    if (params?.type && params.type !== 'All') {
      filtered = filtered.filter((c) => c.type === params.type);
    }

    if (params?.level) {
      filtered = filtered.filter((c) => c.level === params.level);
    }

    if (params?.date) {
      filtered = filtered.filter((c) => c.date === params.date);
    }

    return {
      items: filtered,
      total: filtered.length,
      page: params?.page || 1,
      pageSize: params?.pageSize || 10,
      totalPages: 1,
    };
  },

  async getClassById(id: string): Promise<ClassType> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const classItem = MOCK_CLASSES.find((c) => c.id === id);
    if (!classItem) {
      throw { message: 'Class not found', status: 404 };
    }

    return classItem;
  },

  async bookClass(classId: string): Promise<BookClassResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const classItem = MOCK_CLASSES.find((c) => c.id === classId);
    if (!classItem) {
      throw { message: 'Class not found', status: 404 };
    }

    if (classItem.booked >= classItem.capacity) {
      throw { message: 'Class is full', status: 400 };
    }

    const booking: Booking = {
      id: `booking_${Date.now()}`,
      classId,
      class: classItem,
      userId: '1',
      status: 'confirmed',
      bookedAt: new Date().toISOString(),
    };

    mockBookings.push(booking);
    classItem.booked += 1;

    return {
      booking,
      message: 'Class booked successfully',
    };
  },

  async cancelBooking(classId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const bookingIndex = mockBookings.findIndex((b) => b.classId === classId);
    if (bookingIndex >= 0) {
      mockBookings.splice(bookingIndex, 1);
      const classItem = MOCK_CLASSES.find((c) => c.id === classId);
      if (classItem && classItem.booked > 0) {
        classItem.booked -= 1;
      }
    }
  },

  async joinWaitlist(classId: string): Promise<{ position: number }> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const classItem = MOCK_CLASSES.find((c) => c.id === classId);
    if (!classItem) {
      throw { message: 'Class not found', status: 404 };
    }

    classItem.waitlistCount += 1;

    return { position: classItem.waitlistCount };
  },

  async leaveWaitlist(classId: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const classItem = MOCK_CLASSES.find((c) => c.id === classId);
    if (classItem && classItem.waitlistCount > 0) {
      classItem.waitlistCount -= 1;
    }
  },

  // Helper to get mock bookings
  getBookings(): Booking[] {
    return mockBookings;
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockClassesService : ClassesService;

