import { useState, useCallback } from 'react';
import FinanceService, {
    FinanceStats,
    Transaction,
    FinanceReport,
    Invoice,
} from '../api/services/finance';

export function useFinance() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const getStats = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await FinanceService.getStats();
            return data;
        } catch (err: any) {
            setError(err.message || 'Failed to fetch stats');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getTransactions = useCallback(async (params?: any) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await FinanceService.getTransactions(params);
            return data;
        } catch (err: any) {
            setError(err.message || 'Failed to fetch transactions');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getReports = useCallback(async (period: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await FinanceService.getReports(period);
            return data;
        } catch (err: any) {
            setError(err.message || 'Failed to fetch reports');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const syncReconciliation = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const result = await FinanceService.syncReconciliation();
            return result;
        } catch (err: any) {
            setError(err.message || 'Failed to sync reconciliation');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const getInvoices = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await FinanceService.getInvoices();
            return data;
        } catch (err: any) {
            setError(err.message || 'Failed to fetch invoices');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return {
        isLoading,
        error,
        getStats,
        getTransactions,
        getReports,
        syncReconciliation,
        getInvoices,
    };
}
