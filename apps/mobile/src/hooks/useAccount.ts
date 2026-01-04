import { useMutation } from '@tanstack/react-query';
import { UserService } from '../api/services';
import { DeleteAccountRequest } from '../api/types';

/**
 * Hook to delete user account
 */
export function useDeleteAccount() {
  return useMutation({
    mutationFn: (data: DeleteAccountRequest) => UserService.deleteAccount(data),
  });
}

