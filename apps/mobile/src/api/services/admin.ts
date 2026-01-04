import apiClient from '../client';

export interface BulkActionResponse {
    success: boolean;
    count: number;
    message?: string;
}

export interface ReportResponse {
    url: string;
    name: string;
    type: 'pdf' | 'csv' | 'xlsx';
}

class AdminService {
    /**
     * Bulk update status for multiple items (clients, classes, etc.)
     */
    static async bulkUpdateStatus(type: 'clients' | 'classes', ids: string[], status: string): Promise<BulkActionResponse> {
        const response = await apiClient.post<BulkActionResponse>(`/admin/bulk-status`, {
            type,
            ids,
            status,
        });
        return response.data;
    }

    /**
     * Bulk delete multiple items
     */
    static async bulkDelete(type: 'clients' | 'classes', ids: string[]): Promise<BulkActionResponse> {
        const response = await apiClient.delete<BulkActionResponse>(`/admin/bulk-delete`, {
            data: { type, ids },
        });
        return response.data;
    }

    /**
     * Generate a report
     */
    static async generateReport(
        reportType: 'revenue' | 'attendance' | 'inventory' | 'clients' | 'bookings' | 'payments',
        format: 'pdf' | 'csv' | 'xlsx' = 'pdf',
        locationId?: string,
        startDate?: string | Date,
        endDate?: string | Date
    ): Promise<ReportResponse> {
        const response = await apiClient.post<ReportResponse>(`/admin/reports/generate`, {
            reportType,
            format,
            locationId,
            startDate: startDate instanceof Date ? startDate.toISOString() : startDate,
            endDate: endDate instanceof Date ? endDate.toISOString() : endDate,
        });
        return response.data;
    }
}

export default AdminService;
