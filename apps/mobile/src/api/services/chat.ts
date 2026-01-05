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

export default ChatService;

