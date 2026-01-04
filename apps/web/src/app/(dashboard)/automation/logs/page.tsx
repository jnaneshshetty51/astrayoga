'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  RefreshCcw,
  Search,
  Filter,
  ChevronRight,
  Zap,
  MessageSquare,
  Mail,
  RotateCcw,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock workflow logs
const workflowLogs = [
  {
    id: 1,
    automation: 'Renewal Reminder - 7 Days',
    client: 'Neha Gupta',
    trigger: 'Membership expires Jan 8',
    action: 'WhatsApp sent',
    status: 'success',
    timestamp: '2026-01-02 10:30 AM',
    duration: '1.2s',
  },
  {
    id: 2,
    automation: 'Missed Class Follow-up',
    client: 'Sanjay Kapoor',
    trigger: 'Marked absent - Morning Flow',
    action: 'WhatsApp sent',
    status: 'success',
    timestamp: '2026-01-02 09:45 AM',
    duration: '0.8s',
  },
  {
    id: 3,
    automation: 'Payment Overdue Alert',
    client: 'Vikram Joshi',
    trigger: 'Payment 5 days overdue',
    action: 'WhatsApp + Email sent',
    status: 'success',
    timestamp: '2026-01-02 08:00 AM',
    duration: '2.1s',
  },
  {
    id: 4,
    automation: 'Inactive Client Nudge',
    client: 'Riya Sharma',
    trigger: '14 days since last class',
    action: 'WhatsApp failed',
    status: 'failed',
    error: 'Invalid phone number',
    timestamp: '2026-01-01 06:00 PM',
    duration: '0.5s',
    canRetry: true,
  },
  {
    id: 5,
    automation: 'Renewal Reminder - 7 Days',
    client: 'Arjun Reddy',
    trigger: 'Membership expires Jan 7',
    action: 'WhatsApp sent',
    status: 'success',
    timestamp: '2026-01-01 10:30 AM',
    duration: '1.1s',
  },
  {
    id: 6,
    automation: 'Trial to Member Conversion',
    client: 'Divya Menon',
    trigger: 'Trial class completed',
    action: 'Email sent',
    status: 'success',
    timestamp: '2026-01-01 08:15 AM',
    duration: '1.8s',
  },
  {
    id: 7,
    automation: 'Class Reminder - 24h',
    client: 'System',
    trigger: 'Scheduled batch - 12 clients',
    action: 'WhatsApp batch',
    status: 'partial',
    error: '10 sent, 2 failed',
    timestamp: '2025-12-31 06:00 AM',
    duration: '5.2s',
    canRetry: true,
  },
]

// Summary stats
const logStats = {
  total: 156,
  success: 148,
  failed: 8,
  successRate: 95,
}

const statusFilters = ['All', 'Success', 'Failed', 'Partial']

export default function WorkflowLogsPage() {
  const [statusFilter, setStatusFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLogs = workflowLogs.filter((log) => {
    const matchesStatus = statusFilter === 'All' || log.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesSearch = log.automation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.client.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="success" size="sm">Success</Badge>
      case 'failed':
        return <Badge variant="error" size="sm">Failed</Badge>
      case 'partial':
        return <Badge variant="warning" size="sm">Partial</Badge>
      default:
        return <Badge variant="neutral" size="sm">{status}</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-status-success" />
      case 'failed':
        return <XCircle className="h-5 w-5 text-status-error" />
      case 'partial':
        return <AlertTriangle className="h-5 w-5 text-status-warning" />
      default:
        return <Clock className="h-5 w-5 text-text-secondary" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/automation" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Workflow Logs</h1>
          <p className="text-body text-text-secondary mt-1">
            Execution history and debugging
          </p>
        </div>
        <Button variant="secondary" icon={RefreshCcw}>
          Refresh
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Executions</p>
              <p className="text-2xl font-semibold text-text-primary">{logStats.total}</p>
            </div>
            <Zap className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-success">Successful</p>
              <p className="text-2xl font-semibold text-status-success">{logStats.success}</p>
            </div>
            <CheckCircle className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>
        <Card className="bg-status-error/5 border-status-error/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-error">Failed</p>
              <p className="text-2xl font-semibold text-status-error">{logStats.failed}</p>
            </div>
            <XCircle className="h-8 w-8 text-status-error/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Success Rate</p>
              <p className="text-2xl font-semibold text-text-primary">{logStats.successRate}%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          {statusFilters.map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                statusFilter === status
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search logs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </div>
      </div>

      {/* Logs Table */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader title="Execution History" subtitle={`${filteredLogs.length} entries`} />
        </div>
        <div className="divide-y divide-border">
          {filteredLogs.map((log) => (
            <div key={log.id} className="p-5 hover:bg-sage-tint/30 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${
                    log.status === 'success' ? 'bg-status-success/10' :
                    log.status === 'failed' ? 'bg-status-error/10' : 'bg-status-warning/10'
                  }`}>
                    {getStatusIcon(log.status)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{log.automation}</h3>
                      {getStatusBadge(log.status)}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {log.client !== 'System' && (
                        <span>Client: <span className="font-medium">{log.client}</span> · </span>
                      )}
                      {log.trigger}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-body-sm text-text-disabled flex items-center gap-1">
                        <MessageSquare className="h-3.5 w-3.5" />
                        {log.action}
                      </span>
                      <span className="text-body-sm text-text-disabled flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {log.duration}
                      </span>
                    </div>
                    {log.error && (
                      <p className="text-body-sm text-status-error mt-2 p-2 bg-status-error/5 rounded">
                        Error: {log.error}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-body-sm text-text-secondary">{log.timestamp}</p>
                  </div>
                  {log.canRetry && (
                    <Button variant="secondary" size="sm" icon={RotateCcw}>
                      Retry
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

