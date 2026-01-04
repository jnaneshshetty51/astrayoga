import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import {
  ValidatePromoCodeRequest,
  ValidatePromoCodeResponse,
} from '../types';

export const PromoCodeService = {
  /**
   * Validate a promo code
   */
  async validatePromoCode(
    data: ValidatePromoCodeRequest
  ): Promise<ValidatePromoCodeResponse> {
    try {
      const response = await apiClient.post<ValidatePromoCodeResponse>(
        API_CONFIG.ENDPOINTS.MEMBERSHIP.VALIDATE_PROMO,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

// ============= MOCK IMPLEMENTATION =============

const MOCK_PROMO_CODES: Record<string, ValidatePromoCodeResponse> = {
  YOGA2026: {
    valid: true,
    code: 'YOGA2026',
    discount: {
      type: 'fixed',
      value: 250,
    },
    message: 'You saved ₹250!',
    description: 'New Year Special - Flat ₹250 off',
  },
  WELCOME20: {
    valid: true,
    code: 'WELCOME20',
    discount: {
      type: 'percentage',
      value: 20,
      maxDiscount: 500,
    },
    message: '20% discount applied!',
    description: 'Welcome offer - 20% off (max ₹500)',
  },
  STUDENT15: {
    valid: true,
    code: 'STUDENT15',
    discount: {
      type: 'percentage',
      value: 15,
      maxDiscount: 300,
    },
    message: 'Student discount applied!',
    description: 'Student special - 15% off (max ₹300)',
    minAmount: 1000,
  },
  SUMMER500: {
    valid: true,
    code: 'SUMMER500',
    discount: {
      type: 'fixed',
      value: 500,
    },
    message: 'Summer special - ₹500 off!',
    description: 'Summer Sale - Flat ₹500 discount',
    minAmount: 3000,
  },
};

export const MockPromoCodeService = {
  async validatePromoCode(
    data: ValidatePromoCodeRequest
  ): Promise<ValidatePromoCodeResponse> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const code = data.code.toUpperCase().trim();
    const promoCode = MOCK_PROMO_CODES[code];

    if (!promoCode) {
      return {
        valid: false,
        code: data.code,
        message: 'Invalid promo code',
      };
    }

    // Check minimum amount requirement
    if (promoCode.minAmount && data.amount && data.amount < promoCode.minAmount) {
      return {
        valid: false,
        code: data.code,
        message: `Minimum purchase of ₹${promoCode.minAmount} required`,
      };
    }

    // Check expiry (mock - always valid)
    if (promoCode.expiresAt) {
      const expiryDate = new Date(promoCode.expiresAt);
      if (expiryDate < new Date()) {
        return {
          valid: false,
          code: data.code,
          message: 'Promo code has expired',
        };
      }
    }

    return promoCode;
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockPromoCodeService : PromoCodeService;

