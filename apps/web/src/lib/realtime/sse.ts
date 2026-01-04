/**
 * Server-Sent Events (SSE) Service
 * 
 * SSE provides one-way server-to-client communication, ideal for notifications
 * and live updates that don't require bidirectional communication.
 * 
 * Environment Variables:
 * NEXT_PUBLIC_API_URL - API base URL (default: http://localhost:3003/api)
 */

import { TokenManager } from '@/lib/api/client';

type EventHandler = (data: any) => void;

export class SSEService {
  private eventSource: EventSource | null = null;
  private eventHandlers: Map<string, Set<EventHandler>> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private isConnecting = false;

  /**
   * Connect to SSE endpoint
   */
  connect(token?: string): void {
    if (this.isConnecting || this.eventSource) {
      console.warn('SSE already connected or connecting');
      return;
    }

    this.isConnecting = true;
    const authToken = token || TokenManager.getAccessToken();

    if (!authToken) {
      console.warn('No authentication token available for SSE connection');
      this.isConnecting = false;
      return;
    }

    try {
      // Remove /api suffix if present, since we'll add /api/events
      const baseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003').replace(/\/api\/?$/, '');
      const url = `${baseUrl}/api/events?token=${encodeURIComponent(authToken)}`;

      this.eventSource = new EventSource(url);

      this.setupEventHandlers();
      this.isConnecting = false;
    } catch (error) {
      console.error('Failed to create SSE connection:', error);
      this.isConnecting = false;
      this.scheduleReconnect(authToken);
    }
  }

  /**
   * Setup SSE event handlers
   */
  private setupEventHandlers(): void {
    if (!this.eventSource) return;

    this.eventSource.onopen = () => {
      console.log('✅ SSE connected');
      this.reconnectAttempts = 0;
      this.isConnecting = false;
    };

    this.eventSource.onerror = (error) => {
      console.error('❌ SSE error:', error);
      this.isConnecting = false;

      // Close connection and attempt reconnect
      if (this.eventSource) {
        this.eventSource.close();
        this.eventSource = null;

        const token = TokenManager.getAccessToken();
        if (token && this.reconnectAttempts < this.maxReconnectAttempts) {
          this.scheduleReconnect(token);
        }
      }
    };

    // Handle generic messages
    this.eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.triggerEventHandlers('message', data);
      } catch (error) {
        console.error('Failed to parse SSE message:', error);
      }
    };

    // Setup event-specific listeners for registered handlers
    this.eventHandlers.forEach((_, eventName) => {
      this.eventSource?.addEventListener(eventName, (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data);
          this.triggerEventHandlers(eventName, data);
        } catch (error) {
          console.error(`Failed to parse SSE event "${eventName}":`, error);
        }
      });
    });
  }

  /**
   * Schedule reconnection attempt
   */
  private scheduleReconnect(token: string): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }

    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1); // Exponential backoff

    this.reconnectTimer = setTimeout(() => {
      if (this.reconnectAttempts <= this.maxReconnectAttempts) {
        console.log(`🔄 Attempting SSE reconnection (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
        this.connect(token);
      } else {
        console.error('❌ Max SSE reconnection attempts reached');
      }
    }, delay);
  }

  /**
   * Check if SSE is connected
   */
  isConnected(): boolean {
    return this.eventSource !== null && this.eventSource.readyState === EventSource.OPEN;
  }

  /**
   * Subscribe to events
   */
  on(event: string, callback: EventHandler): void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
    }
    this.eventHandlers.get(event)!.add(callback);

    // Add event listener to EventSource if connected
    if (this.eventSource && this.eventSource.readyState === EventSource.OPEN) {
      this.eventSource.addEventListener(event, (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data);
          callback(data);
        } catch (error) {
          console.error(`Failed to parse SSE event "${event}":`, error);
        }
      });
    }
  }

  /**
   * Unsubscribe from events
   */
  off(event: string, callback?: EventHandler): void {
    if (this.eventHandlers.has(event)) {
      if (callback) {
        this.eventHandlers.get(event)!.delete(callback);
      } else {
        this.eventHandlers.get(event)!.clear();
      }
    }

    // Note: EventSource doesn't support removing individual listeners,
    // so we just remove from our handlers map
  }

  /**
   * Trigger event handlers
   */
  private triggerEventHandlers(event: string, data: any): void {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in SSE event handler for "${event}":`, error);
        }
      });
    }
  }

  /**
   * Disconnect from SSE endpoint
   */
  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }

    this.eventHandlers.clear();
    this.reconnectAttempts = 0;
    this.isConnecting = false;
  }
}

// Export singleton instance
export const sseService = new SSEService();

