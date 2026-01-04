import { useMutation } from '@tanstack/react-query';
import { FeedbackService } from '../api/services';
import { SubmitFeedbackRequest } from '../api';

/**
 * Hook to submit class feedback
 */
export function useSubmitFeedback() {
  return useMutation({
    mutationFn: (data: SubmitFeedbackRequest) =>
      FeedbackService.submitFeedback(data),
  });
}

