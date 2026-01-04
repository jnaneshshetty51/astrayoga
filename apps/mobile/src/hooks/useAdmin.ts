import { useMutation, useQueryClient } from '@tanstack/react-query';
import AdminService from '../api/services/admin';
import { organizationKeys } from './useOrganization';

/**
 * Hook for bulk administrative actions
 */
export function useBulkActions() {
    const queryClient = useQueryClient();

    const bulkUpdateStatusMutation = useMutation({
        mutationFn: (params: { type: 'clients' | 'classes'; ids: string[]; status: string }) =>
            AdminService.bulkUpdateStatus(params.type, params.ids, params.status),
        onSuccess: (_, variables) => {
            // Invalidate relevant queries
            if (variables.type === 'clients') {
                queryClient.invalidateQueries({ queryKey: organizationKeys.clients.all });
            } else {
                queryClient.invalidateQueries({ queryKey: organizationKeys.classes.all });
            }
        },
    });

    const bulkDeleteMutation = useMutation({
        mutationFn: (params: { type: 'clients' | 'classes'; ids: string[] }) =>
            AdminService.bulkDelete(params.type, params.ids),
        onSuccess: (_, variables) => {
            // Invalidate relevant queries
            if (variables.type === 'clients') {
                queryClient.invalidateQueries({ queryKey: organizationKeys.clients.all });
            } else {
                queryClient.invalidateQueries({ queryKey: organizationKeys.classes.all });
            }
        },
    });

    return {
        bulkUpdateStatus: bulkUpdateStatusMutation,
        bulkDelete: bulkDeleteMutation,
    };
}

/**
 * Hook for report generation
 */
export function useReports() {
    const generateReportMutation = useMutation({
        mutationFn: (params: {
            reportType: 'revenue' | 'attendance' | 'inventory' | 'clients' | 'bookings' | 'payments';
            format: 'pdf' | 'csv' | 'xlsx';
            locationId?: string;
            startDate?: string | Date;
            endDate?: string | Date;
        }) =>
            AdminService.generateReport(
                params.reportType,
                params.format,
                params.locationId,
                params.startDate,
                params.endDate
            ),
    });

    return {
        generateReport: generateReportMutation,
    };
}
