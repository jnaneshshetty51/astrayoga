import { useEffect } from 'react';
import { useNetwork } from '../contexts/NetworkContext';
import { offlineSync } from '../services/offline';
import { useQueryClient } from '@tanstack/react-query';

/**
 * Hook to automatically sync queued requests when online
 */
export function useOfflineSync() {
  const { isOnline } = useNetwork();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (isOnline) {
      // Sync queued requests when back online
      offlineSync.syncQueue().then((result) => {
        if (result.success > 0) {
          // Invalidate queries to refetch updated data
          queryClient.invalidateQueries();
          console.log(`Synced ${result.success} requests successfully`);
        }
      });

      // Clear expired cache
      offlineSync.clearExpiredCache();
    }
  }, [isOnline, queryClient]);
}

