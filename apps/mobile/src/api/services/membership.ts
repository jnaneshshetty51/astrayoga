import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  Membership,
  MembershipPlan,
  RenewMembershipRequest,
  RenewMembershipResponse,
  Payment,
} from '../types';

export const MembershipService = {
  /**
   * Get current membership
   */
  async getCurrentMembership(): Promise<Membership | null> {
    try {
      const response = await apiClient.get<Membership>(
        API_CONFIG.ENDPOINTS.MEMBERSHIP.CURRENT
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get available plans
   */
  async getPlans(): Promise<MembershipPlan[]> {
    try {
      const response = await apiClient.get<MembershipPlan[]>(
        API_CONFIG.ENDPOINTS.MEMBERSHIP.PLANS
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Renew membership
   */
  async renewMembership(data: RenewMembershipRequest): Promise<RenewMembershipResponse> {
    try {
      const response = await apiClient.post<RenewMembershipResponse>(
        API_CONFIG.ENDPOINTS.MEMBERSHIP.RENEW,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },

  /**
   * Get payment history
   */
  async getPaymentHistory(): Promise<Payment[]> {
    try {
      const response = await apiClient.get<Payment[]>(
        API_CONFIG.ENDPOINTS.PAYMENTS.LIST
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default MembershipService;

