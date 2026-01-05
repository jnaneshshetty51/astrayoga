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

export default SupportService;

