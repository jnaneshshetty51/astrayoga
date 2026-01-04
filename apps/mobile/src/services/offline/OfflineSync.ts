import apiClient from '../../api/client';
import { offlineQueue, QueuedRequest } from './OfflineQueue';
import { offlineStorage } from './OfflineStorage';

/**
 * Service for syncing queued requests when back online
 */
class OfflineSyncService {
  /**
   * Sync all queued requests
   */
  async syncQueue(): Promise<{ success: number; failed: number }> {
    if (offlineQueue.isSyncInProgress()) {
      console.log('Sync already in progress');
      return { success: 0, failed: 0 };
    }

    offlineQueue.setSyncInProgress(true);

    try {
      const queue = await offlineQueue.getQueue();
      if (queue.length === 0) {
        offlineQueue.setSyncInProgress(false);
        return { success: 0, failed: 0 };
      }

      console.log(`Syncing ${queue.length} queued requests...`);

      let successCount = 0;
      let failedCount = 0;

      // Process requests in order
      for (const request of queue) {
        try {
          await this.processRequest(request);
          await offlineQueue.dequeue(request.id);
          successCount++;
        } catch (error) {
          console.warn(`Failed to sync request ${request.id}:`, error);
          
          // Increment retry count
          const shouldRetry = await offlineQueue.incrementRetry(request.id);
          if (!shouldRetry) {
            // Max retries exceeded, remove from queue
            await offlineQueue.dequeue(request.id);
            failedCount++;
          }
        }
      }

      console.log(`Sync complete: ${successCount} succeeded, ${failedCount} failed`);
      offlineQueue.setSyncInProgress(false);

      return { success: successCount, failed: failedCount };
    } catch (error) {
      console.error('Sync error:', error);
      offlineQueue.setSyncInProgress(false);
      return { success: 0, failed: 0 };
    }
  }

  /**
   * Process a single queued request
   */
  private async processRequest(request: QueuedRequest): Promise<any> {
    const config: any = {
      method: request.method,
      url: request.url,
      headers: request.headers,
    };

    if (request.data && ['POST', 'PUT', 'PATCH'].includes(request.method)) {
      config.data = request.data;
    }

    const response = await apiClient(config);
    return response.data;
  }

  /**
   * Clear expired cache entries
   */
  async clearExpiredCache(): Promise<void> {
    try {
      const keys = await offlineStorage.getAllKeys();
      // Check each key and remove if expired (get() already handles expiry)
      for (const key of keys) {
        await offlineStorage.get(key);
      }
    } catch (error) {
      console.warn('Clear expired cache error:', error);
    }
  }
}

export const offlineSync = new OfflineSyncService();

