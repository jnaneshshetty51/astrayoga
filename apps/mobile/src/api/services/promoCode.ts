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

export default PromoCodeService;

