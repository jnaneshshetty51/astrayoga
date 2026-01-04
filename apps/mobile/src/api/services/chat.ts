import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  Chat,
  ChatMessage,
  SendMessageRequest,
  SendMessageResponse,
  GetMessagesResponse,
} from '../types';

export const ChatService = {
  /**
   * Get user's chat conversations
   */
  async getConversations(): Promise<Chat[]> {
    try {
      const response = await apiClient.get<Chat[]>(
        API_CONFIG.ENDPOINTS.CHAT.LIST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get messages for a chat
   */
  async getMessages(
    chatId: string,
    cursor?: string
  ): Promise<GetMessagesResponse> {
    try {
      const params = cursor ? { cursor } : {};
      const response = await apiClient.get<GetMessagesResponse>(
        API_CONFIG.ENDPOINTS.CHAT.MESSAGES(chatId),
        { params }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Start a new chat conversation
   */
  async startChat(): Promise<{ chatId: string }> {
    try {
      const response = await apiClient.post<{ chatId: string }>(
        API_CONFIG.ENDPOINTS.CHAT.START
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Send a message
   */
  async sendMessage(
    data: SendMessageRequest
  ): Promise<SendMessageResponse> {
    try {
      const response = await apiClient.post<SendMessageResponse>(
        API_CONFIG.ENDPOINTS.CHAT.SEND,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

const MOCK_CHAT_ID = 'chat-123';

const createMockMessage = (
  id: string,
  message: string,
  senderRole: 'user' | 'support',
  minutesAgo: number
): ChatMessage => ({
  id,
  chatId: MOCK_CHAT_ID,
  senderId: senderRole === 'user' ? 'user-1' : 'support-1',
  senderName: senderRole === 'user' ? 'You' : 'Support Team',
  senderRole,
  message,
  timestamp: new Date(Date.now() - minutesAgo * 60000).toISOString(),
  read: true,
});

const MOCK_MESSAGES: ChatMessage[] = [
  createMockMessage('msg-1', 'Hello! How can I help you today?', 'support', 5),
  createMockMessage('msg-2', 'I have a question about my membership renewal', 'user', 4),
  createMockMessage('msg-3', 'Sure! I\'d be happy to help with that. Can you provide more details?', 'support', 3),
];

export const MockChatService = {
  async getConversations(): Promise<Chat[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return [
      {
        id: MOCK_CHAT_ID,
        userId: 'user-1',
        status: 'open',
        lastMessage: MOCK_MESSAGES[MOCK_MESSAGES.length - 1],
        lastMessageAt: MOCK_MESSAGES[MOCK_MESSAGES.length - 1].timestamp,
        unreadCount: 0,
        createdAt: new Date(Date.now() - 10 * 60000).toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  },

  async getMessages(
    chatId: string,
    cursor?: string
  ): Promise<GetMessagesResponse> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      messages: MOCK_MESSAGES,
      chatId,
      hasMore: false,
    };
  },

  async startChat(): Promise<{ chatId: string }> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { chatId: MOCK_CHAT_ID };
  },

  async sendMessage(
    data: SendMessageRequest
  ): Promise<SendMessageResponse> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      chatId: data.chatId || MOCK_CHAT_ID,
      senderId: 'user-1',
      senderName: 'You',
      senderRole: 'user',
      message: data.message,
      timestamp: new Date().toISOString(),
      read: false,
    };

    // Simulate support reply after 2 seconds (in real app, this would come from backend)
    setTimeout(() => {
      // This would trigger a real-time update in production
    }, 2000);

    return {
      success: true,
      message: newMessage,
      chatId: data.chatId || MOCK_CHAT_ID,
    };
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockChatService : ChatService;

