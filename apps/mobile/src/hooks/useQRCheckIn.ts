import { useMutation } from '@tanstack/react-query';
import { QRCheckInService, QRCheckInRequest } from '../api/services';

/**
 * Hook to check in using QR code
 */
export function useQRCheckIn() {
  return useMutation({
    mutationFn: (data: QRCheckInRequest) => QRCheckInService.checkIn(data),
  });
}

