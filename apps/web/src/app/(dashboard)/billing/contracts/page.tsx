'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  FileText,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  Download,
  Plus,
  Eye,
  Edit2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Contracts data
const contracts = [
  {
    id: 1,
    name: 'AstraYoga Master Service Agreement',
    type: 'Service Agreement',
    status: 'active',
    startDate: '2025-01-01',
    endDate: '2026-01-01',
    value: 119988,
    autoRenew: true,
    daysUntilRenewal: 364,
  },
  {
    id: 2,
    name: 'Data Processing Agreement (DPA)',
    type: 'Compliance',
    status: 'active',
    startDate: '2025-01-01',
    endDate: null,
    value: null,
    autoRenew: false,
    daysUntilRenewal: null,
  },
  {
    id: 3,
    name: 'WhatsApp Business API Terms',
    type: 'Integration',
    status: 'active',
    startDate: '2025-06-01',
    endDate: '2026-06-01',
    value: 24000,
    autoRenew: true,
    daysUntilRenewal: 150,
  },
  {
    id: 4,
    name: 'Premium Support SLA',
    type: 'Support',
    status: 'expiring',
    startDate: '2025-01-01',
    endDate: '2026-01-15',
    value: 36000,
    autoRenew: false,
    daysUntilRenewal: 13,
  },
]

// SLA metrics
const slaMetrics = {
  uptime: 99.9,
  responseTime: '< 2 hours',
  ticketsThisMonth: 3,
  avgResolution: '4.2 hours',
}

export default function ContractsPage() {
  const [selectedContract, setSelectedContract] = useState(contracts[0])

  const getStatusBadge = (status: string, daysUntilRenewal: number | null) => {
    if (status === 'expiring' || (daysUntilRenewal && daysUntilRenewal < 30)) {
      return <Badge variant="warning" size="sm">Expiring Soon</Badge>
    }
    if (status === 'active') {
      return <Badge variant="success" size="sm">Active</Badge>
    }
    return <Badge variant="neutral" size="sm">{status}</Badge>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/billing" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Contracts & SLAs</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage agreements and track service levels
          </p>
        </div>
        <Button variant="primary" icon={Plus}>
          Add Contract
        </Button>
      </div>

      {/* SLA Overview */}
      <Card className="bg-gradient-to-br from-sage-tint to-sand">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-body font-medium text-text-primary">Service Level Agreement</h3>
          <Badge variant="success">All Metrics Met</Badge>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white rounded-xl">
            <p className="text-body-sm text-text-secondary">Uptime</p>
            <p className="text-2xl font-semibold text-status-success mt-1">{slaMetrics.uptime}%</p>
            <p className="text-body-sm text-text-disabled">Target: 99.5%</p>
          </div>
          <div className="p-4 bg-white rounded-xl">
            <p className="text-body-sm text-text-secondary">Response Time</p>
            <p className="text-2xl font-semibold text-text-primary mt-1">{slaMetrics.responseTime}</p>
            <p className="text-body-sm text-text-disabled">Target: {'<'} 4 hours</p>
          </div>
          <div className="p-4 bg-white rounded-xl">
            <p className="text-body-sm text-text-secondary">Tickets This Month</p>
            <p className="text-2xl font-semibold text-text-primary mt-1">{slaMetrics.ticketsThisMonth}</p>
            <p className="text-body-sm text-text-disabled">All resolved</p>
          </div>
          <div className="p-4 bg-white rounded-xl">
            <p className="text-body-sm text-text-secondary">Avg Resolution</p>
            <p className="text-2xl font-semibold text-text-primary mt-1">{slaMetrics.avgResolution}</p>
            <p className="text-body-sm text-text-disabled">Target: {'<'} 8 hours</p>
          </div>
        </div>
      </Card>

      {/* Contracts List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader title="Active Contracts" subtitle={`${contracts.length} agreements`} />
            </div>
            <div className="divide-y divide-border">
              {contracts.map((contract) => (
                <button
                  key={contract.id}
                  onClick={() => setSelectedContract(contract)}
                  className={`w-full text-left p-5 transition-colors ${
                    selectedContract.id === contract.id ? 'bg-sage-tint/50' : 'hover:bg-sage-tint/30'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`p-2 rounded-lg ${
                        contract.status === 'expiring' ? 'bg-status-warning/10' : 'bg-sage-tint'
                      }`}>
                        <FileText className={`h-5 w-5 ${
                          contract.status === 'expiring' ? 'text-status-warning' : 'text-sage-deep'
                        }`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-body font-medium text-text-primary">{contract.name}</h3>
                          {getStatusBadge(contract.status, contract.daysUntilRenewal)}
                        </div>
                        <Badge variant="neutral" size="sm" className="mt-1">{contract.type}</Badge>
                        <div className="flex items-center gap-4 mt-2 text-body-sm text-text-secondary">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {contract.endDate 
                              ? `Expires ${new Date(contract.endDate).toLocaleDateString('en-IN')}`
                              : 'No expiry'
                            }
                          </span>
                          {contract.value && (
                            <span>₹{contract.value.toLocaleString()}/year</span>
                          )}
                        </div>
                      </div>
                    </div>
                    {contract.daysUntilRenewal && contract.daysUntilRenewal < 30 && (
                      <AlertTriangle className="h-5 w-5 text-status-warning" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Contract Detail */}
        <div className="space-y-6">
          <Card>
            <CardHeader title={selectedContract.name} />
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Status</span>
                {getStatusBadge(selectedContract.status, selectedContract.daysUntilRenewal)}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Type</span>
                <span className="text-body text-text-primary">{selectedContract.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Start Date</span>
                <span className="text-body text-text-primary">
                  {new Date(selectedContract.startDate).toLocaleDateString('en-IN')}
                </span>
              </div>
              {selectedContract.endDate && (
                <div className="flex items-center justify-between">
                  <span className="text-body-sm text-text-secondary">End Date</span>
                  <span className="text-body text-text-primary">
                    {new Date(selectedContract.endDate).toLocaleDateString('en-IN')}
                  </span>
                </div>
              )}
              {selectedContract.value && (
                <div className="flex items-center justify-between">
                  <span className="text-body-sm text-text-secondary">Annual Value</span>
                  <span className="text-body font-medium text-text-primary">
                    ₹{selectedContract.value.toLocaleString()}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Auto-Renew</span>
                <span className="text-body text-text-primary">
                  {selectedContract.autoRenew ? 'Yes' : 'No'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border space-y-2">
              <Button variant="secondary" className="w-full" icon={Download}>
                Download PDF
              </Button>
              <Button variant="secondary" className="w-full" icon={Eye}>
                View Full Agreement
              </Button>
            </div>
          </Card>

          {selectedContract.daysUntilRenewal && selectedContract.daysUntilRenewal < 30 && (
            <Card className="bg-status-warning/5 border-status-warning/20">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-status-warning flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-text-primary">Renewal Required</p>
                  <p className="text-body-sm text-text-secondary mt-1">
                    This contract expires in {selectedContract.daysUntilRenewal} days.
                    {!selectedContract.autoRenew && ' Manual renewal is required.'}
                  </p>
                  <Button variant="primary" size="sm" className="mt-3">
                    Renew Now
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

