/**
 * React Hook for Real-time Updates
 * 
 * Manages WebSocket/SSE connections and integrates with React Query
 * for automatic cache updates on real-time events.
 */

import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { wsService } from '@/lib/realtime/websocket';
import { sseService } from '@/lib/realtime/sse';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/lib/toast';

export type RealtimeTransport = 'websocket' | 'sse';

interface UseRealtimeOptions {
  /**
   * Transport method to use ('websocket' or 'sse')
   * @default 'websocket'
   */
  transport?: RealtimeTransport;

  /**
   * Whether to automatically connect on mount
   * @default true
   */
  autoConnect?: boolean;

  /**
   * Events to subscribe to
   */
  events?: string[];

  /**
   * Custom event handlers
   */
  onEvent?: (event: string, data: any) => void;
}

/**
 * Hook for real-time updates with React Query integration
 */
export function useRealtime(options: UseRealtimeOptions = {}) {
  const {
    transport = 'websocket',
    autoConnect = true,
    events = [],
    onEvent,
  } = options;

  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAuth();
  const handlersRef = useRef<Map<string, (data: any) => void>>(new Map());
  const service = transport === 'websocket' ? wsService : sseService;

  // Connect on mount if user is authenticated
  useEffect(() => {
    if (!autoConnect || !isAuthenticated || !user) {
      return;
    }

    const token = typeof window !== 'undefined'
      ? localStorage.getItem('access_token')
      : null;

    if (token) {
      service.connect(token);
    }

    return () => {
      // Cleanup handled by disconnect on unmount
    };
  }, [autoConnect, isAuthenticated, user, transport]);

  // Setup default event handlers for common events
  useEffect(() => {
    if (!isAuthenticated || !user) {
      return;
    }

    // Class capacity updates
    const handleClassCapacityUpdate = (data: { classId: string; booked: number; capacity: number }) => {
      queryClient.setQueryData(['classes', data.classId], (old: any) => {
        if (!old) return old;
        return {
          ...old,
          booked: data.booked,
          capacity: data.capacity,
        };
      });

      // Also invalidate classes list to reflect changes
      queryClient.invalidateQueries({ queryKey: ['classes'] });

      onEvent?.('class:capacity:updated', data);
    };

    // Booking created
    const handleBookingCreated = (data: any) => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      toast.success('New booking created');
      onEvent?.('booking:created', data);
    };

    // Booking cancelled
    const handleBookingCancelled = (data: { bookingId: string }) => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      queryClient.invalidateQueries({ queryKey: ['classes'] });
      onEvent?.('booking:cancelled', data);
    };

    // Notification events
    const handleNotification = (notification: any) => {
      // Invalidate notifications query
      queryClient.invalidateQueries({ queryKey: ['notifications'] });

      // Show toast notification
      if (notification.message) {
        toast.info(notification.message, {
          duration: notification.duration || 4000,
        });
      }

      onEvent?.('notification:new', notification);
    };

    // Register default handlers
    service.on('class:capacity:updated', handleClassCapacityUpdate);
    service.on('booking:created', handleBookingCreated);
    service.on('booking:cancelled', handleBookingCancelled);
    service.on('notification:new', handleNotification);

    // Store handlers for cleanup
    handlersRef.current.set('class:capacity:updated', handleClassCapacityUpdate);
    handlersRef.current.set('booking:created', handleBookingCreated);
    handlersRef.current.set('booking:cancelled', handleBookingCancelled);
    handlersRef.current.set('notification:new', handleNotification);

    // Register custom events
    events.forEach(event => {
      const handler = (data: any) => {
        onEvent?.(event, data);
      };
      service.on(event, handler);
      handlersRef.current.set(event, handler);
    });

    // Cleanup
    return () => {
      handlersRef.current.forEach((handler, event) => {
        service.off(event, handler);
      });
      handlersRef.current.clear();
    };
  }, [isAuthenticated, user, events, onEvent, queryClient, service]);

  // Disconnect on unmount
  useEffect(() => {
    return () => {
      if (autoConnect) {
        service.disconnect();
      }
    };
  }, [autoConnect, service]);

  return {
    isConnected: service.isConnected(),
    connect: (token?: string) => service.connect(token),
    disconnect: () => service.disconnect(),
    emit: (event: string, data: any) => {
      if (transport === 'websocket') {
        (service as typeof wsService).emit(event, data);
      } else {
        console.warn('emit() is only available with WebSocket transport');
      }
    },
    on: (event: string, callback: (data: any) => void) => service.on(event, callback),
    off: (event: string, callback?: (data: any) => void) => service.off(event, callback),
  };
}

/**
 * Hook for subscribing to specific real-time events
 */
export function useRealtimeEvent<T = any>(
  event: string,
  handler: (data: T) => void,
  options: { transport?: RealtimeTransport } = {}
) {
  const { transport = 'websocket' } = options;
  const service = transport === 'websocket' ? wsService : sseService;

  useEffect(() => {
    service.on(event, handler);

    return () => {
      service.off(event, handler);
    };
  }, [event, handler, service]);
}

