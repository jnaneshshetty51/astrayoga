import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Represents a queued API request
 */
export interface QueuedRequest {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  url: string;
  data?: any;
  headers?: Record<string, string>;
  timestamp: number;
  retryCount?: number;
}

/**
 * Service for queueing API requests when offline and syncing when online
 */
class OfflineQueueService {
  private readonly QUEUE_KEY = '@astra_yoga_offline_queue';
  private readonly MAX_RETRY_COUNT = 3;
  private syncInProgress = false;
  private syncCallbacks: Array<() => void> = [];

  /**
   * Add a request to the offline queue
   */
  async enqueue(request: Omit<QueuedRequest, 'id' | 'timestamp'>): Promise<void> {
    try {
      const queue = await this.getQueue();
      const queuedRequest: QueuedRequest = {
        ...request,
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: Date.now(),
        retryCount: 0,
      };

      queue.push(queuedRequest);
      await this.saveQueue(queue);
    } catch (error) {
      console.warn('OfflineQueue.enqueue error:', error);
      throw error;
    }
  }

  /**
   * Get all queued requests
   */
  async getQueue(): Promise<QueuedRequest[]> {
    try {
      const queueJson = await AsyncStorage.getItem(this.QUEUE_KEY);
      if (!queueJson) {
        return [];
      }
      return JSON.parse(queueJson) as QueuedRequest[];
    } catch (error) {
      console.warn('OfflineQueue.getQueue error:', error);
      return [];
    }
  }

  /**
   * Save the queue to storage
   */
  private async saveQueue(queue: QueuedRequest[]): Promise<void> {
    try {
      await AsyncStorage.setItem(this.QUEUE_KEY, JSON.stringify(queue));
    } catch (error) {
      console.warn('OfflineQueue.saveQueue error:', error);
      throw error;
    }
  }

  /**
   * Remove a request from the queue
   */
  async dequeue(requestId: string): Promise<void> {
    try {
      const queue = await this.getQueue();
      const filteredQueue = queue.filter((req) => req.id !== requestId);
      await this.saveQueue(filteredQueue);
    } catch (error) {
      console.warn('OfflineQueue.dequeue error:', error);
    }
  }

  /**
   * Clear all queued requests
   */
  async clearQueue(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.QUEUE_KEY);
    } catch (error) {
      console.warn('OfflineQueue.clearQueue error:', error);
    }
  }

  /**
   * Get the number of queued requests
   */
  async getQueueSize(): Promise<number> {
    const queue = await this.getQueue();
    return queue.length;
  }

  /**
   * Increment retry count for a request
   */
  async incrementRetry(requestId: string): Promise<boolean> {
    try {
      const queue = await this.getQueue();
      const request = queue.find((req) => req.id === requestId);

      if (!request) {
        return false;
      }

      request.retryCount = (request.retryCount || 0) + 1;

      // Remove if max retries exceeded
      if (request.retryCount >= this.MAX_RETRY_COUNT) {
        const filteredQueue = queue.filter((req) => req.id !== requestId);
        await this.saveQueue(filteredQueue);
        return false;
      }

      await this.saveQueue(queue);
      return true;
    } catch (error) {
      console.warn('OfflineQueue.incrementRetry error:', error);
      return false;
    }
  }

  /**
   * Register a callback to be called when sync completes
   */
  onSyncComplete(callback: () => void): () => void {
    this.syncCallbacks.push(callback);
    return () => {
      this.syncCallbacks = this.syncCallbacks.filter((cb) => cb !== callback);
    };
  }

  /**
   * Notify all sync callbacks
   */
  private notifySyncCallbacks(): void {
    this.syncCallbacks.forEach((callback) => {
      try {
        callback();
      } catch (error) {
        console.warn('OfflineQueue sync callback error:', error);
      }
    });
  }

  /**
   * Check if sync is in progress
   */
  isSyncInProgress(): boolean {
    return this.syncInProgress;
  }

  /**
   * Set sync in progress flag
   */
  setSyncInProgress(inProgress: boolean): void {
    this.syncInProgress = inProgress;
    if (!inProgress) {
      this.notifySyncCallbacks();
    }
  }
}

export const offlineQueue = new OfflineQueueService();

