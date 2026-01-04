import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { NotificationsService } from '../api/services';

// Query keys
export const notificationsKeys = {
  all: ['notifications'] as const,
  list: () => [...notificationsKeys.all, 'list'] as const,
};

/**
 * Hook to fetch notifications
 */
export function useNotifications() {
  return useQuery({
    queryKey: notificationsKeys.list(),
    queryFn: () => NotificationsService.getNotifications(),
    staleTime: 1000 * 60, // 1 minute (notifications should be fresh)
  });
}

/**
 * Hook to mark notification as read
 */
export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => NotificationsService.markAsRead(id),
    onMutate: async (id) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: notificationsKeys.list() });
      const previous = queryClient.getQueryData(notificationsKeys.list());
      
      queryClient.setQueryData(notificationsKeys.list(), (old: any) =>
        old?.map((n: any) => (n.id === id ? { ...n, read: true } : n))
      );
      
      return { previous };
    },
    onError: (_err, _id, context) => {
      queryClient.setQueryData(notificationsKeys.list(), context?.previous);
    },
  });
}

/**
 * Hook to mark all notifications as read
 */
export function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => NotificationsService.markAllAsRead(),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: notificationsKeys.list() });
      const previous = queryClient.getQueryData(notificationsKeys.list());
      
      queryClient.setQueryData(notificationsKeys.list(), (old: any) =>
        old?.map((n: any) => ({ ...n, read: true }))
      );
      
      return { previous };
    },
    onError: (_err, _vars, context) => {
      queryClient.setQueryData(notificationsKeys.list(), context?.previous);
    },
  });
}

/**
 * Hook to delete a notification
 */
export function useDeleteNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => NotificationsService.deleteNotification(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: notificationsKeys.list() });
      const previous = queryClient.getQueryData(notificationsKeys.list());
      
      queryClient.setQueryData(notificationsKeys.list(), (old: any) =>
        old?.filter((n: any) => n.id !== id)
      );
      
      return { previous };
    },
    onError: (_err, _id, context) => {
      queryClient.setQueryData(notificationsKeys.list(), context?.previous);
    },
  });
}

/**
 * Hook to get unread count
 */
export function useUnreadCount() {
  const { data: notifications } = useNotifications();
  return notifications?.filter((n) => !n.read).length ?? 0;
}

