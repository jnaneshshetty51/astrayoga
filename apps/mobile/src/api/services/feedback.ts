import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';
import { SubmitFeedbackRequest, SubmitFeedbackResponse } from '../types';

export const FeedbackService = {
  /**
   * Submit class feedback
   */
  async submitFeedback(data: SubmitFeedbackRequest): Promise<SubmitFeedbackResponse> {
    try {
      const response = await apiClient.post<SubmitFeedbackResponse>(
        API_CONFIG.ENDPOINTS.FEEDBACK.SUBMIT,
        data
      );
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  },
};

export default FeedbackService;

