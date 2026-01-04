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

// ============= MOCK IMPLEMENTATION =============

export const MockFeedbackService = {
  async submitFeedback(data: SubmitFeedbackRequest): Promise<SubmitFeedbackResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Simulate validation
    if (data.rating < 1 || data.rating > 5) {
      throw { message: 'Invalid rating', status: 400 };
    }

    console.log('Feedback submitted:', data);

    return {
      success: true,
      message: 'Thank you for your feedback!',
    };
  },
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockFeedbackService : FeedbackService;

