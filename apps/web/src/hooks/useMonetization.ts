'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { MonetizationService } from '@/lib/api/services/monetization';
import { parseApiError } from '@/lib/api/client';

export const monetizationKeys = {
    all: ['monetization'] as const,
    stats: () => [...monetizationKeys.all, 'stats'] as const,
    history: (params?: any) => [...monetizationKeys.all, 'history', params] as const,
    products: (params?: any) => [...monetizationKeys.all, 'products', params] as const,
    services: () => [...monetizationKeys.all, 'services'] as const,
    recommendations: () => [...monetizationKeys.all, 'recommendations'] as const,
};

/**
 * Hook to fetch revenue stats
 */
export function useRevenueStats() {
    return useQuery({
        queryKey: monetizationKeys.stats(),
        queryFn: () => MonetizationService.getRevenueStats(),
    });
}

/**
 * Hook to fetch revenue history
 */
export function useRevenueHistory(params?: { limit?: number; offset?: number }) {
    return useQuery({
        queryKey: monetizationKeys.history(params),
        queryFn: () => MonetizationService.getRevenueHistory(params?.limit, params?.offset),
    });
}

/**
 * Hook to fetch store products
 */
export function useStoreProducts(search?: string, category?: string) {
    return useQuery({
        queryKey: monetizationKeys.products({ search, category }),
        queryFn: () => MonetizationService.getStoreProducts(search, category),
    });
}

/**
 * Hook to fetch marketing services
 */
export function useMarketingServices() {
    return useQuery({
        queryKey: monetizationKeys.services(),
        queryFn: () => MonetizationService.getMarketingServices(),
    });
}

/**
 * Hook to fetch growth recommendations (Smart Upsells)
 */
export function useGrowthRecommendations() {
    return useQuery({
        queryKey: monetizationKeys.recommendations(),
        queryFn: () => MonetizationService.getGrowthRecommendations(),
    });
}

/**
 * Mutation hooks
 */
export function useWithdrawal() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { amount: number; bankDetails: any }) =>
            MonetizationService.requestWithdrawal(data.amount, data.bankDetails),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: monetizationKeys.stats() });
        }
    });
}

export function usePurchaseMarketingService() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (serviceId: string) => MonetizationService.purchaseMarketingService(serviceId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: monetizationKeys.stats() });
        }
    });
}
