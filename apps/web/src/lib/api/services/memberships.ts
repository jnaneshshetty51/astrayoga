import apiClient from '../client';
import { API_CONFIG } from '../config';
import type {
  Membership,
  MembershipPlan,
  ApiResponse,
} from '../types';

export interface RenewMembershipRequest {
  planId: string;
  promoCode?: string;
}

export interface RenewMembershipResponse {
  membership: Membership;
  paymentRequired: boolean;
  paymentId?: string;
  message: string;
}

export class MembershipsService {
  /**
   * Get current membership
   */
  static async getCurrentMembership(): Promise<Membership | null> {
    const response = await apiClient.get<ApiResponse<Membership | null>>(
      API_CONFIG.ENDPOINTS.MEMBERSHIP.CURRENT
    );
    return response.data.data;
  }

  /**
   * Get available membership plans
   */
  static async getMembershipPlans(): Promise<MembershipPlan[]> {
    const response = await apiClient.get<ApiResponse<MembershipPlan[]>>(
      API_CONFIG.ENDPOINTS.MEMBERSHIP.PLANS
    );
    return response.data.data;
  }

  /**
   * Renew membership
   */
  static async renewMembership(data: RenewMembershipRequest): Promise<RenewMembershipResponse> {
    const response = await apiClient.post<ApiResponse<RenewMembershipResponse>>(
      API_CONFIG.ENDPOINTS.MEMBERSHIP.RENEW,
      data
    );
    return response.data.data;
  }

  /**
   * Get membership history
   */
  static async getMembershipHistory(): Promise<Membership[]> {
    const response = await apiClient.get<ApiResponse<Membership[]>>(
      API_CONFIG.ENDPOINTS.MEMBERSHIP.HISTORY
    );
    return response.data.data;
  }

  /**
   * Validate promo code
   */
  static async validatePromoCode(code: string, planId: string): Promise<{
    valid: boolean;
    discount?: number;
    message?: string;
  }> {
    const response = await apiClient.post<ApiResponse<{
      valid: boolean;
      discount?: number;
      message?: string;
    }>>(
      API_CONFIG.ENDPOINTS.MEMBERSHIP.VALIDATE_PROMO,
      { code, planId }
    );
    return response.data.data;
  }
}

