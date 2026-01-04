import { useMutation } from '@tanstack/react-query';
import { PromoCodeService } from '../api/services/promoCode';
import { ValidatePromoCodeRequest, ValidatePromoCodeResponse } from '../api/types';

// Query keys
export const promoCodeKeys = {
  all: ['promoCode'] as const,
  validate: () => [...promoCodeKeys.all, 'validate'] as const,
};

/**
 * Hook to validate a promo code
 */
export function useValidatePromoCode() {
  return useMutation({
    mutationFn: (data: ValidatePromoCodeRequest) =>
      PromoCodeService.validatePromoCode(data),
  });
}

/**
 * Calculate discount amount from promo code response
 */
export function calculateDiscount(
  originalAmount: number,
  promoResponse: ValidatePromoCodeResponse
): number {
  if (!promoResponse.valid || !promoResponse.discount) {
    return 0;
  }

  const { discount } = promoResponse;

  if (discount.type === 'fixed') {
    return Math.min(discount.value, originalAmount);
  } else if (discount.type === 'percentage') {
    const discountAmount = (originalAmount * discount.value) / 100;
    if (discount.maxDiscount) {
      return Math.min(discountAmount, discount.maxDiscount);
    }
    return discountAmount;
  }

  return 0;
}

