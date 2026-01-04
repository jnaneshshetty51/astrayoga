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

// ============= MOCK IMPLEMENTATION =============

const MOCK_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly Unlimited',
    description: 'Unlimited access to all classes for a month',
    price: 2500,
    duration: 30,
    durationLabel: 'month',
    features: ['Unlimited classes', 'All class types', 'Priority booking', 'Cancel anytime'],
    popular: true,
  },
  {
    id: 'quarterly',
    name: 'Quarterly Unlimited',
    description: 'Unlimited access for 3 months with savings',
    price: 6750,
    duration: 90,
    durationLabel: '3 months',
    features: ['Unlimited classes', 'All class types', 'Priority booking', '10% savings', 'Includes 1 guest pass'],
    popular: false,
    savings: '10%',
  },
  {
    id: 'annual',
    name: 'Annual Unlimited',
    description: 'Best value - unlimited access for a full year',
    price: 24000,
    duration: 365,
    durationLabel: 'year',
    features: ['Unlimited classes', 'All class types', 'Priority booking', '20% savings', 'Includes 5 guest passes', 'Free merchandise'],
    popular: false,
    savings: '20%',
  },
  {
    id: 'classpack10',
    name: '10-Class Pack',
    description: 'Flexible pack of 10 classes',
    price: 3000,
    duration: 90,
    durationLabel: '3 months validity',
    features: ['10 classes', 'Valid for 3 months', 'All class types'],
    popular: false,
  },
];

const MOCK_CURRENT_MEMBERSHIP: Membership = {
  id: 'm1',
  userId: '1',
  planId: 'monthly',
  plan: MOCK_PLANS[0],
  status: 'active',
  startDate: '2026-01-15',
  endDate: '2026-02-15',
  autoRenew: false,
};

const MOCK_PAYMENT_HISTORY: Payment[] = [
  {
    id: 'p1',
    userId: '1',
    amount: 2500,
    currency: 'INR',
    status: 'completed',
    type: 'membership',
    description: 'Monthly Unlimited - January 2026',
    paymentMethod: 'UPI',
    transactionId: 'txn_123456',
    createdAt: '2025-12-15T10:00:00Z',
    completedAt: '2025-12-15T10:00:30Z',
  },
  {
    id: 'p2',
    userId: '1',
    amount: 2500,
    currency: 'INR',
    status: 'completed',
    type: 'membership',
    description: 'Monthly Unlimited - December 2025',
    paymentMethod: 'Credit Card',
    transactionId: 'txn_123455',
    createdAt: '2025-11-15T10:00:00Z',
    completedAt: '2025-11-15T10:00:30Z',
  },
  {
    id: 'p3',
    userId: '1',
    amount: 2500,
    currency: 'INR',
    status: 'completed',
    type: 'membership',
    description: 'Monthly Unlimited - November 2025',
    paymentMethod: 'UPI',
    transactionId: 'txn_123454',
    createdAt: '2025-10-15T10:00:00Z',
    completedAt: '2025-10-15T10:00:30Z',
  },
];

export const MockMembershipService = {
  async getCurrentMembership(): Promise<Membership | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_CURRENT_MEMBERSHIP;
  },

  async getPlans(): Promise<MembershipPlan[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_PLANS;
  },

  async renewMembership(data: RenewMembershipRequest): Promise<RenewMembershipResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const plan = MOCK_PLANS.find((p) => p.id === data.planId);
    if (!plan) {
      throw { message: 'Plan not found', status: 404 };
    }

    const newMembership: Membership = {
      ...MOCK_CURRENT_MEMBERSHIP,
      planId: data.planId,
      plan,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + plan.duration * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
    };

    return {
      membership: newMembership,
      paymentId: `pay_${Date.now()}`,
      amount: plan.price,
    };
  },

  async getPaymentHistory(): Promise<Payment[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return MOCK_PAYMENT_HISTORY;
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockMembershipService : MembershipService;

