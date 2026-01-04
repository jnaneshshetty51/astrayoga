import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  CreateSupportTicketRequest,
  CreateSupportTicketResponse,
  SupportTicket,
} from '../types';

export const SupportService = {
  /**
   * Create a support ticket
   */
  async createTicket(
    data: CreateSupportTicketRequest
  ): Promise<CreateSupportTicketResponse> {
    try {
      const response = await apiClient.post<CreateSupportTicketResponse>(
        API_CONFIG.ENDPOINTS.SUPPORT.CREATE_TICKET,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get user's support tickets
   */
  async getTickets(): Promise<SupportTicket[]> {
    try {
      const response = await apiClient.get<SupportTicket[]>(
        API_CONFIG.ENDPOINTS.SUPPORT.TICKETS
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

export const MockSupportService = {
  async createTicket(
    data: CreateSupportTicketRequest
  ): Promise<CreateSupportTicketResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const ticket: SupportTicket = {
      id: `TKT-${Date.now()}`,
      subject: data.subject,
      message: data.message,
      category: data.category || 'general',
      priority: data.priority || 'medium',
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    console.log('Support ticket created:', ticket);

    return {
      success: true,
      ticket,
      message: 'Your support ticket has been created successfully!',
    };
  },

  async getTickets(): Promise<SupportTicket[]> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return [];
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockSupportService : SupportService;

