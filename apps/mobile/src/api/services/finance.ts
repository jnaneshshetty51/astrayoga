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

// ============= MOCK IMPLEMENTATION =============

export const MockFinanceService = {
    async getStats(): Promise<FinanceStats> {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return {
            monthlyRevenue: 124500,
            pendingPayouts: 18200,
            activeSubscriptions: 156,
            revenueGrowth: 12.5,
        };
    },

    async getTransactions(): Promise<Transaction[]> {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return [
            {
                id: '1',
                amount: 2500,
                currency: 'INR',
                status: 'completed',
                type: 'membership',
                description: 'Platinum Membership renewal',
                paymentMethod: 'UPI',
                transactionId: 'TXN123456789',
                createdAt: new Date().toISOString(),
            },
            {
                id: '2',
                amount: 500,
                currency: 'INR',
                status: 'completed',
                type: 'class',
                description: 'Hatha Yoga - Single Session',
                paymentMethod: 'Credit Card',
                transactionId: 'TXN987654321',
                createdAt: new Date(Date.now() - 86400000).toISOString(),
            },
            {
                id: '3',
                amount: 1500,
                currency: 'INR',
                status: 'pending',
                type: 'event',
                description: 'Workshop: Yoga for Stress Relief',
                paymentMethod: 'Net Banking',
                transactionId: 'TXN456789123',
                createdAt: new Date(Date.now() - 172800000).toISOString(),
            },
        ];
    },

    async getReports(): Promise<FinanceReport[]> {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return [
            { period: 'Jan', revenue: 45000, expenses: 12000, profit: 33000 },
            { period: 'Feb', revenue: 52000, expenses: 15000, profit: 37000 },
            { period: 'Mar', revenue: 48000, expenses: 14000, profit: 34000 },
            { period: 'Apr', revenue: 61000, expenses: 18000, profit: 43000 },
            { period: 'May', revenue: 55000, expenses: 16000, profit: 39000 },
            { period: 'Jun', revenue: 67000, expenses: 20000, profit: 47000 },
        ];
    },

    async syncReconciliation(): Promise<{ success: boolean; message: string }> {
        await new Promise((resolve) => setTimeout(resolve, 2000));
        return { success: true, message: 'Reconciliation completed successfully' };
    },

    async getInvoices(): Promise<Invoice[]> {
        await new Promise((resolve) => setTimeout(resolve, 800));
        return [
            {
                id: 'INV-001',
                invoiceNumber: 'INV-2023-001',
                amount: 2500,
                status: 'paid',
                dueDate: '2023-11-25',
                clientName: 'Rahul Sharma',
                createdAt: '2023-10-25',
            },
            {
                id: 'INV-002',
                invoiceNumber: 'INV-2023-002',
                amount: 1200,
                status: 'unpaid',
                dueDate: '2023-10-30',
                clientName: 'Priya Singh',
                createdAt: '2023-10-20',
            },
        ];
    }
};

const USE_MOCK_API = true;
export default USE_MOCK_API ? MockFinanceService : FinanceService;
