import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ClassesService } from '../api/services';
import { ClassListParams, ApiError } from '../api';

// Query keys
export const classesKeys = {
  all: ['classes'] as const,
  lists: () => [...classesKeys.all, 'list'] as const,
  list: (params?: ClassListParams) => [...classesKeys.lists(), params] as const,
  details: () => [...classesKeys.all, 'detail'] as const,
  detail: (id: string) => [...classesKeys.details(), id] as const,
};

/**
 * Hook to fetch list of classes with filters
 */
export function useClasses(params?: ClassListParams) {
  return useQuery({
    queryKey: classesKeys.list(params),
    queryFn: () => ClassesService.getClasses(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

/**
 * Hook to fetch a single class by ID
 */
export function useClass(id: string) {
  return useQuery({
    queryKey: classesKeys.detail(id),
    queryFn: () => ClassesService.getClassById(id),
    enabled: !!id,
  });
}

/**
 * Hook to book a class
 */
export function useBookClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => ClassesService.bookClass(classId),
    onSuccess: async (response, classId) => {
      // Invalidate classes list to update booked count
      queryClient.invalidateQueries({ queryKey: classesKeys.lists() });
      // Invalidate specific class
      queryClient.invalidateQueries({ queryKey: classesKeys.detail(classId) });
      // Invalidate bookings
      queryClient.invalidateQueries({ queryKey: ['bookings'] });

      // Schedule class reminder notification
      try {
        // Get class details for notification
        const classData = await queryClient.fetchQuery({
          queryKey: classesKeys.detail(classId),
          queryFn: () => ClassesService.getClassById(classId),
        });

        if (classData && classData.date && classData.time) {
          const { notificationService } = await import('../services/notifications');

          // Parse class date and time
          const classDate = new Date(classData.date);
          const [hours, minutes] = classData.time.split(':').map(Number);
          classDate.setHours(hours, minutes, 0, 0);

          // Schedule reminder 15 minutes before class
          await notificationService.scheduleClassReminder(
            classId,
            classData.name || 'Your class',
            classDate,
            15, // 15 minutes before
            {
              imageUrl: classData.imageUrl,
              instructorName: typeof classData.instructor === 'object'
                ? classData.instructor.name
                : classData.instructor,
              location: classData.room || classData.location,
            }
          );

          // Also send immediate booking confirmation with rich notification
          const booking = response?.booking || { id: 'temp', classId };
          await notificationService.scheduleLocalNotification({
            title: 'Booking Confirmed! ✅',
            subtitle: classData.name || 'Your class',
            body: `You're booked for ${classData.name || 'this class'} on ${classData.date}`,
            imageUrl: classData.imageUrl,
            categoryIdentifier: 'booking_confirmed',
            threadIdentifier: 'bookings', // Group all booking notifications
            data: {
              type: 'booking_confirmed',
              classId,
              bookingId: booking.id,
            },
          });
        }
      } catch (error) {
        // Don't fail the booking if notification scheduling fails
        console.warn('Failed to schedule class reminder:', error);
      }
    },
  });
}

/**
 * Hook to cancel a booking by class ID
 */
export function useCancelBookingByClass() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => ClassesService.cancelBooking(classId),
    onSuccess: (_data, classId) => {
      queryClient.invalidateQueries({ queryKey: classesKeys.lists() });
      queryClient.invalidateQueries({ queryKey: classesKeys.detail(classId) });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}

/**
 * Hook to join waitlist
 */
export function useJoinWaitlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => ClassesService.joinWaitlist(classId),
    onSuccess: (_data, classId) => {
      queryClient.invalidateQueries({ queryKey: classesKeys.detail(classId) });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}

/**
 * Hook to leave waitlist
 */
export function useLeaveWaitlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (classId: string) => ClassesService.leaveWaitlist(classId),
    onSuccess: (_data, classId) => {
      queryClient.invalidateQueries({ queryKey: classesKeys.detail(classId) });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
  });
}

