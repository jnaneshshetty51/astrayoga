import apiClient, { parseApiError } from '../client';
import { API_CONFIG } from '../config';

export interface FinanceStats {
    monthlyRevenue: number;
    pendingPayouts: number;
    activeSubscriptions: number;
    revenueGrowth: number;
}

export interface Transaction {
    id: string;
    amount: number;
    currency: string;
    status: 'completed' | 'pending' | 'failed' | 'refunded';
    type: 'membership' | 'class' | 'event';
    description: string;
    paymentMethod: string;
    transactionId: string;
    createdAt: string;
}

export interface FinanceReport {
    period: string;
    revenue: number;
    expenses: number;
    profit: number;
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    amount: number;
    status: 'paid' | 'unpaid' | 'overdue';
    dueDate: string;
    clientName: string;
    createdAt: string;
}

export const FinanceService = {
    async getStats(): Promise<FinanceStats> {
        try {
            const response = await apiClient.get<FinanceStats>(API_CONFIG.ENDPOINTS.FINANCE.STATS);
            return response.data;
        } catch (error) {
            throw parseApiError(error);
        }
    },

    async getTransactions(params?: any): Promise<Transaction[]> {
        try {
            const response = await apiClient.get<Transaction[]>(API_CONFIG.ENDPOINTS.FINANCE.TRANSACTIONS, { params });
            return response.data;
        } catch (error) {
            throw parseApiError(error);
        }
    },

    async getReports(period: string): Promise<FinanceReport[]> {
        try {
            const response = await apiClient.get<FinanceReport[]>(API_CONFIG.ENDPOINTS.FINANCE.REPORTS, { params: { period } });
            return response.data;
        } catch (error) {
            throw parseApiError(error);
        }
    },

    async syncReconciliation(): Promise<{ success: boolean; message: string }> {
        try {
            const response = await apiClient.post(API_CONFIG.ENDPOINTS.FINANCE.RECONCILIATION.SYNC);
            return response.data;
        } catch (error) {
            throw parseApiError(error);
        }
    },

    async getInvoices(): Promise<Invoice[]> {
        try {
            const response = await apiClient.get<Invoice[]>(API_CONFIG.ENDPOINTS.FINANCE.INVOICES.LIST);
            return response.data;
        } catch (error) {
            throw parseApiError(error);
        }
    }
};

export default FinanceService;
