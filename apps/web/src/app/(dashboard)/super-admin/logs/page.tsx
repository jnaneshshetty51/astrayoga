'use client'

import { useState, useMemo } from 'react'
import {
  Shield,
  Search,
  Filter,
  Download,
  User,
  Building2,
  Settings,
  AlertTriangle,
  CheckCircle,
  Info,
  Clock,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, SkeletonTable } from '@/components/ui'
import { useAuditLogs } from '@/hooks/useSuperAdmin'
import { MOCK_AUDIT_LOGS } from '@/lib/mock-data'

const actionTypes = ['All', 'Created', 'Updated', 'Deleted', 'Viewed', 'Suspended', 'Failed']
const statusFilters = ['All', 'Success', 'Warning', 'Error', 'Info']

export default function AuditLogsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [actionFilter, setActionFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  // Fetch audit logs from API
  const { data: logsData, isLoading: logsLoading, error: logsError } = useAuditLogs({
    action: actionFilter !== 'All' ? actionFilter.toLowerCase() : undefined,
    status: statusFilter !== 'All' ? statusFilter.toLowerCase() : undefined,
    search: searchQuery || undefined,
    page: 1,
    limit: 50,
  })

  // Transform API logs data
  const auditLogs = useMemo(() => {
    const displayData = logsData?.items?.length ? logsData : MOCK_AUDIT_LOGS
    if (!displayData) return []

    const logs = displayData.items || []
    return logs.map((log) => ({
      id: log.id,
      timestamp: log.timestamp,
      user: log.user || 'System',
      userRole: log.userRole || 'system',
      organization: log.organization,
      action: log.action,
      resource: log.resource,
      details: log.details,
      ipAddress: 'N/A', // Would need IP in API response
      status: log.action === 'suspended' || log.action === 'failed' ? 'warning' :
        log.action === 'deleted' ? 'error' : 'success',
    }))
  }, [logsData])

  const filteredLogs = auditLogs.filter((log) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      if (
        !log.user.toLowerCase().includes(query) &&
        !log.organization.toLowerCase().includes(query) &&
        !log.resource.toLowerCase().includes(query) &&
        !log.details.toLowerCase().includes(query)
      ) {
        return false
      }
    }

    if (actionFilter !== 'All' && log.action !== actionFilter.toLowerCase()) {
      return false
    }

    if (statusFilter !== 'All' && log.status !== statusFilter.toLowerCase()) {
      return false
    }

    return true
  })

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    return {
      date: date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }),
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-status-success" />
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-status-warning" />
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-status-error" />
      case 'info':
        return <Info className="h-4 w-4 text-status-info" />
      default:
        return <Clock className="h-4 w-4 text-text-disabled" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="success" size="sm">Success</Badge>
      case 'warning':
        return <Badge variant="warning" size="sm">Warning</Badge>
      case 'error':
        return <Badge variant="error" size="sm">Error</Badge>
      case 'info':
        return <Badge variant="info" size="sm">Info</Badge>
      default:
        return <Badge variant="neutral" size="sm">{status}</Badge>
    }
  }

  const getActionBadge = (action: string) => {
    const variant =
      action === 'created'
        ? 'success'
        : action === 'updated'
          ? 'info'
          : action === 'deleted' || action === 'suspended'
            ? 'error'
            : 'neutral'
    return (
      <Badge variant={variant} size="sm" className="capitalize">
        {action}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Audit Logs</h1>
          <p className="text-body text-text-secondary mt-1">
            Complete audit trail of all platform activities and changes
          </p>
        </div>
        <Button variant="secondary" icon={Download}>
          Export Logs
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Search by user, organization, resource..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <select
              value={actionFilter}
              onChange={(e) => setActionFilter(e.target.value)}
              className="px-4 py-2 border border-border rounded-button text-body-sm focus:outline-none focus:ring-2 focus:ring-sage"
            >
              {actionTypes.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-border rounded-button text-body-sm focus:outline-none focus:ring-2 focus:ring-sage"
            >
              {statusFilters.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Error State */}
      {logsError && (
        <Card className="border-status-error/20 bg-status-error/5">
          <div className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-status-error" />
            <div>
              <p className="text-body font-medium text-status-error">Failed to load audit logs</p>
              <p className="text-body-sm text-text-secondary">
                {logsError instanceof Error ? logsError.message : 'Please try again later'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Audit Logs Table */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader
            title="Activity Logs"
            subtitle={
              logsLoading
                ? 'Loading...'
                : `${filteredLogs.length} entries found${logsData ? ` (Page ${logsData.page} of ${logsData.totalPages})` : ''}`
            }
          />
        </div>
        {logsLoading ? (
          <div className="p-5">
            <SkeletonTable rows={5} cols={7} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-sand">
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Timestamp</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">User</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Organization</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Action</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Resource</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Details</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-text-secondary">
                      No audit logs found
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => {
                    const { date, time } = formatTimestamp(log.timestamp)
                    return (
                      <tr
                        key={log.id}
                        className="border-b border-border hover:bg-sage-tint/30 transition-colors"
                      >
                        <td className="py-4 px-5">
                          <div>
                            <p className="text-body-sm text-text-primary">{date}</p>
                            <p className="text-body-sm text-text-secondary">{time}</p>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-text-disabled" />
                            <div>
                              <p className="text-body text-text-primary">{log.user}</p>
                              <p className="text-body-sm text-text-secondary">{log.userRole}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-text-disabled" />
                            <span className="text-body text-text-primary">{log.organization}</span>
                          </div>
                        </td>
                        <td className="py-4 px-5">{getActionBadge(log.action)}</td>
                        <td className="py-4 px-5">
                          <span className="text-body text-text-primary">{log.resource}</span>
                        </td>
                        <td className="py-4 px-5">
                          <span className="text-body-sm text-text-secondary">{log.details}</span>
                          <p className="text-body-sm text-text-disabled mt-1">IP: {log.ipAddress}</p>
                        </td>
                        <td className="py-4 px-5">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(log.status)}
                            {getStatusBadge(log.status)}
                          </div>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
