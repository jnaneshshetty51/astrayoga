import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ChatService } from '../api/services';
import { SendMessageRequest, ChatMessage } from '../api/types';

// Query keys
export const chatKeys = {
  all: ['chat'] as const,
  conversations: () => [...chatKeys.all, 'conversations'] as const,
  messages: (chatId: string) => [...chatKeys.all, 'messages', chatId] as const,
};

/**
 * Hook to fetch chat conversations
 */
export function useChatConversations() {
  return useQuery({
    queryKey: chatKeys.conversations(),
    queryFn: () => ChatService.getConversations(),
    staleTime: 1000 * 30, // 30 seconds
  });
}

/**
 * Hook to fetch messages for a chat
 */
export function useChatMessages(chatId: string | null, enabled: boolean = true) {
  return useQuery({
    queryKey: chatId ? chatKeys.messages(chatId) : ['chat', 'messages', 'null'],
    queryFn: () => ChatService.getMessages(chatId!),
    enabled: enabled && !!chatId,
    staleTime: 0, // Always refetch messages
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });
}

/**
 * Hook to send a message
 */
export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: SendMessageRequest) => ChatService.sendMessage(data),
    onSuccess: (response) => {
      // Invalidate and refetch messages for this chat
      queryClient.invalidateQueries({
        queryKey: chatKeys.messages(response.chatId),
      });
      // Also update conversations list
      queryClient.invalidateQueries({
        queryKey: chatKeys.conversations(),
      });
    },
  });
}

/**
 * Hook to start a new chat
 */
export function useStartChat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => ChatService.startChat(),
    onSuccess: () => {
      // Invalidate conversations list
      queryClient.invalidateQueries({
        queryKey: chatKeys.conversations(),
      });
    },
  });
}

/**
 * Hook to manage active chat with real-time polling
 */
export function useActiveChat() {
  const [chatId, setChatId] = useState<string | null>(null);
  const messagesQuery = useChatMessages(chatId, !!chatId);
  const startChatMutation = useStartChat();
  const sendMessageMutation = useSendMessage();

  // Auto-poll for new messages when chat is active
  // Polling is handled by React Query's refetchInterval in useChatMessages

  const startNewChat = async () => {
    try {
      const { chatId: newChatId } = await startChatMutation.mutateAsync();
      setChatId(newChatId);
      return newChatId;
    } catch (error) {
      throw error;
    }
  };

  const sendMessage = async (message: string) => {
    if (!chatId) {
      throw new Error('No active chat');
    }
    return sendMessageMutation.mutateAsync({
      chatId,
      message,
    });
  };

  return {
    chatId,
    setChatId,
    messages: messagesQuery.data?.messages || [],
    isLoading: messagesQuery.isLoading,
    isRefetching: messagesQuery.isRefetching,
    startNewChat,
    sendMessage,
    isSending: sendMessageMutation.isPending,
    isStarting: startChatMutation.isPending,
  };
}

