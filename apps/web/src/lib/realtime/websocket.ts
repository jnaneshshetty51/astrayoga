/**
 * WebSocket Service for Real-time Communication
 * 
 * Supports Socket.io client library (recommended) or native WebSocket API.
 * 
 * Installation:
 * npm install socket.io-client
 * 
 * Environment Variables:
 * NEXT_PUBLIC_WS_URL - WebSocket server URL (default: ws://localhost:3003)
 */

import { TokenManager } from '@/lib/api/client';

// Type definitions for Socket.io (if installed)
interface SocketIOSocket {
  on(event: string, callback: (data: any) => void): void;
  off(event: string, callback?: (data: any) => void): void;
  emit(event: string, data: any): void;
  disconnect(): void;
  connected: boolean;
}

interface SocketIOClient {
  (url: string, options?: any): SocketIOSocket;
}

type Socket = SocketIOSocket | WebSocket | null;

export class WebSocketService {
  private socket: Socket = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private eventHandlers: Map<string, Set<(data: any) => void>> = new Map();
  private isConnecting = false;
  private useSocketIO = false;

  /**
   * Connect to WebSocket server
   */
  connect(token?: string): void {
    if (this.isConnecting || (this.socket && this.isConnected())) {
      console.warn('WebSocket already connected or connecting');
      return;
    }

    this.isConnecting = true;
    const authToken = token || TokenManager.getAccessToken();

    if (!authToken) {
      console.warn('No authentication token available for WebSocket connection');
      this.isConnecting = false;
      return;
    }

    try {
      // Try to use Socket.io if available
      this.trySocketIOConnection(authToken);
    } catch (error) {
      // Fallback to native WebSocket
      console.warn('Socket.io not available, falling back to native WebSocket');
      this.connectNativeWebSocket(authToken);
    }
  }

  /**
   * Try to connect using Socket.io
   */
  private trySocketIOConnection(token: string): void {
    try {
      // Dynamic import check for socket.io-client
      const io = (window as any).io as SocketIOClient;

      if (!io) {
        throw new Error('Socket.io client not available');
      }

      this.useSocketIO = true;
      const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3003';

      this.socket = io(wsUrl, {
        auth: { token },
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionDelay: this.reconnectDelay,
        reconnectionAttempts: this.maxReconnectAttempts,
      });

      this.setupSocketIOHandlers();
      this.isConnecting = false;
    } catch (error) {
      // Fallback to native WebSocket
      this.connectNativeWebSocket(token);
    }
  }

  /**
   * Setup Socket.io event handlers
   */
  private setupSocketIOHandlers(): void {
    if (!this.socket || !this.useSocketIO) return;

    const socket = this.socket as SocketIOSocket;

    socket.on('connect', () => {
      console.log('✅ WebSocket connected (Socket.io)');
      this.reconnectAttempts = 0;
      this.isConnecting = false;
    });

    socket.on('disconnect', () => {
      console.log('⚠️ WebSocket disconnected (Socket.io)');
      this.isConnecting = false;
    });

    socket.on('error', (error: any) => {
      console.error('❌ WebSocket error:', error);
      this.isConnecting = false;
    });
  }

  /**
   * Connect using native WebSocket API
   */
  private connectNativeWebSocket(token: string): void {
    try {
      const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:3003';
      const url = wsUrl.replace(/^http/, 'ws') + `?token=${encodeURIComponent(token)}`;

      this.useSocketIO = false;
      this.socket = new WebSocket(url);

      this.setupNativeWebSocketHandlers();
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      this.isConnecting = false;
      this.scheduleReconnect(token);
    }
  }

  /**
   * Setup native WebSocket event handlers
   */
  private setupNativeWebSocketHandlers(): void {
    if (!this.socket || this.useSocketIO) return;

    const socket = this.socket as WebSocket;

    socket.onopen = () => {
      console.log('✅ WebSocket connected (Native)');
      this.reconnectAttempts = 0;
      this.isConnecting = false;
    };

    socket.onclose = () => {
      console.log('⚠️ WebSocket disconnected (Native)');
      this.isConnecting = false;

      // Attempt reconnection if not intentional
      if (this.reconnectAttempts < this.maxReconnectAttempts) {
        const token = TokenManager.getAccessToken();
        if (token) {
          this.scheduleReconnect(token);
        }
      }
    };

    socket.onerror = (error) => {
      console.error('❌ WebSocket error:', error);
      this.isConnecting = false;
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        // Handle event-based messages
        if (data.event && data.data) {
          this.triggerEventHandlers(data.event, data.data);
        } else {
          // Handle direct messages
          this.triggerEventHandlers('message', data);
        }
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };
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
        console.log(`🔄 Attempting WebSocket reconnection (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
        this.connect(token);
      } else {
        console.error('❌ Max reconnection attempts reached');
      }
    }, delay);
  }

  /**
   * Check if socket is connected
   */
  isConnected(): boolean {
    if (!this.socket) return false;

    if (this.useSocketIO) {
      return (this.socket as SocketIOSocket).connected;
    } else {
      return (this.socket as WebSocket).readyState === WebSocket.OPEN;
    }
  }

  /**
   * Subscribe to events
   */
  on(event: string, callback: (data: any) => void): void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
    }
    this.eventHandlers.get(event)!.add(callback);

    // Also subscribe to socket events if using Socket.io
    if (this.socket && this.useSocketIO) {
      (this.socket as SocketIOSocket).on(event, callback);
    }
  }

  /**
   * Unsubscribe from events
   */
  off(event: string, callback?: (data: any) => void): void {
    if (this.eventHandlers.has(event)) {
      if (callback) {
        this.eventHandlers.get(event)!.delete(callback);
      } else {
        this.eventHandlers.get(event)!.clear();
      }
    }

    // Also unsubscribe from socket events if using Socket.io
    if (this.socket && this.useSocketIO) {
      (this.socket as SocketIOSocket).off(event, callback);
    }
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
          console.error(`Error in event handler for "${event}":`, error);
        }
      });
    }
  }

  /**
   * Emit events to server
   */
  emit(event: string, data: any): void {
    if (!this.socket) {
      console.warn('WebSocket not connected. Cannot emit event:', event);
      return;
    }

    if (this.useSocketIO) {
      (this.socket as SocketIOSocket).emit(event, data);
    } else {
      const socket = this.socket as WebSocket;
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(JSON.stringify({ event, data }));
      } else {
        console.warn('WebSocket not open. Cannot emit event:', event);
      }
    }
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.socket) {
      if (this.useSocketIO) {
        (this.socket as SocketIOSocket).disconnect();
      } else {
        (this.socket as WebSocket).close();
      }
      this.socket = null;
    }

    this.eventHandlers.clear();
    this.reconnectAttempts = 0;
    this.isConnecting = false;
  }

  /**
   * Join a room/namespace (Socket.io only)
   */
  join(room: string): void {
    if (this.socket && this.useSocketIO) {
      (this.socket as SocketIOSocket).emit('join', room);
    } else {
      console.warn('join() is only available with Socket.io');
    }
  }

  /**
   * Leave a room/namespace (Socket.io only)
   */
  leave(room: string): void {
    if (this.socket && this.useSocketIO) {
      (this.socket as SocketIOSocket).emit('leave', room);
    } else {
      console.warn('leave() is only available with Socket.io');
    }
  }
}

// Export singleton instance
export const wsService = new WebSocketService();
