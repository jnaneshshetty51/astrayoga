import { API_CONFIG } from '../config';
import {
    RevenueStats,
    RevenueTransaction,
    StoreProduct,
    MarketingService,
    GrowthRecommendation
} from '../types';

/**
 * Service for revenue tracking and monetization features
 */
export const MonetizationService = {
    /**
     * REVENUE HUB
     */
    async getRevenueStats(): Promise<RevenueStats> {
        const response = await fetch(API_CONFIG.ENDPOINTS.REVENUE.STATS, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const result = await response.json();
        return result.data;
    },

    async getRevenueHistory(limit = 10, offset = 0): Promise<RevenueTransaction[]> {
        const response = await fetch(`${API_CONFIG.ENDPOINTS.REVENUE.HISTORY}?limit=${limit}&offset=${offset}`, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const result = await response.json();
        return result.data;
    },

    async requestWithdrawal(amount: number, bankDetails: any): Promise<any> {
        const response = await fetch(API_CONFIG.ENDPOINTS.REVENUE.WITHDRAW, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ amount, bankDetails })
        });
        return response.json();
    },

    /**
     * AFFILIATE STORE
     */
    async getStoreProducts(search?: string, category?: string): Promise<StoreProduct[]> {
        let url = API_CONFIG.ENDPOINTS.STORE.PRODUCTS;
        const params = new URLSearchParams();
        if (search) params.append('search', search);
        if (category) params.append('category', category);
        if (params.toString()) url += `?${params.toString()}`;

        const response = await fetch(url, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const result = await response.json();
        return result.data;
    },

    /**
     * GROWTH HUB
     */
    async getMarketingServices(): Promise<MarketingService[]> {
        const response = await fetch(API_CONFIG.ENDPOINTS.GROWTH.SERVICES, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const result = await response.json();
        return result.data;
    },

    async purchaseMarketingService(serviceId: string): Promise<any> {
        const response = await fetch(API_CONFIG.ENDPOINTS.GROWTH.PURCHASE, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ serviceId })
        });
        return response.json();
    },

    async getGrowthRecommendations(): Promise<GrowthRecommendation[]> {
        const response = await fetch(API_CONFIG.ENDPOINTS.GROWTH.RECOMMENDATIONS, {
            headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const result = await response.json();
        return result.data;
    }
};
