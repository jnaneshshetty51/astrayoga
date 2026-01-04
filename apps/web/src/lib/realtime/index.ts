/**
 * Real-time features utilities
 * 
 * Frontend infrastructure is complete and ready for backend WebSocket/SSE server.
 * See README.md for implementation guide and backend requirements.
 */

export { wsService } from './websocket';
export { sseService } from './sse';

// Re-export types and utilities
export type { WebSocketService } from './websocket';
export type { SSEService } from './sse';

/**
 * Real-time service wrapper (for backward compatibility)
 * Uses WebSocket by default
 */
import { wsService } from './websocket';

export const realtimeService = {
  connect: (token?: string) => wsService.connect(token),
  disconnect: () => wsService.disconnect(),
  on: (event: string, callback: (data: any) => void) => wsService.on(event, callback),
  off: (event: string, callback?: (data: any) => void) => wsService.off(event, callback),
  emit: (event: string, data: any) => wsService.emit(event, data),
  isConnected: () => wsService.isConnected(),
  join: (room: string) => wsService.join(room),
  leave: (room: string) => wsService.leave(room),
};

