import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';

export interface QRCheckInRequest {
  bookingId: string;
  classId?: string;
  qrCodeData: string;
}

export interface QRCheckInResponse {
  success: boolean;
  message: string;
  bookingId: string;
  className?: string;
}

export const QRCheckInService = {
  /**
   * Check in using QR code
   */
  async checkIn(data: QRCheckInRequest): Promise<QRCheckInResponse> {
    try {
      const response = await apiClient.post<QRCheckInResponse>(
        API_CONFIG.ENDPOINTS.QR_CHECK_IN.CHECK_IN,
        {
          bookingId: data.bookingId,
          classId: data.classId,
          qrCodeData: data.qrCodeData,
        }
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

