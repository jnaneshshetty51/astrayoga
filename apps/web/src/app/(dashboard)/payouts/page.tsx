'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IndianRupee,
  Calendar,
  CheckCircle,
  Clock,
  Download,
  Settings,
  ChevronRight,
  User,
} from 'lucide-react'
import { Button, Card, CardHeader, Badge, Avatar, StatCard } from '@/components/ui'
import ExportModal from '@/components/ExportModal'
import { ExportColumn, formatters } from '@/utils/export'

// Payout Rules
const payoutRules = [
  {
    id: 1,
    instructor: 'Ananya Sharma',
    type: 'per-class',
    amount: 500,
    effectiveFrom: 'Jan 1, 2026',
  },
  {
    id: 2,
    instructor: 'Rahul Verma',
    type: 'per-class',
    amount: 450,
    effectiveFrom: 'Jan 1, 2026',
  },
  {
    id: 3,
    instructor: 'Priya Patel',
    type: 'monthly',
    amount: 15000,
    effectiveFrom: 'Dec 1, 2025',
  },
]

// Calculated Payouts
const payouts = [
  {
    id: 1,
    instructor: 'Ananya Sharma',
    period: 'December 2025',
    classes: 48,
    amount: 24000,
    status: 'paid',
    paidOn: '2026-01-01',
    date: '2025-12-01',
  },
  {
    id: 2,
    instructor: 'Rahul Verma',
    period: 'December 2025',
    classes: 32,
    amount: 14400,
    status: 'paid',
    paidOn: '2026-01-01',
    date: '2025-12-01',
  },
  {
    id: 3,
    instructor: 'Priya Patel',
    period: 'December 2025',
    classes: 20,
    amount: 15000,
    status: 'paid',
    paidOn: '2026-01-01',
    date: '2025-12-01',
  },
  {
    id: 4,
    instructor: 'Ananya Sharma',
    period: 'January 2026 (Partial)',
    classes: 4,
    amount: 2000,
    status: 'pending',
    paidOn: null,
    date: '2026-01-01',
  },
  {
    id: 5,
    instructor: 'Rahul Verma',
    period: 'January 2026 (Partial)',
    classes: 2,
    amount: 900,
    status: 'pending',
    paidOn: null,
    date: '2026-01-01',
  },
]

// Payout History
const payoutHistory = [
  { month: 'December 2025', total: 53400, instructors: 3, paidOn: 'Jan 1, 2026' },
  { month: 'November 2025', total: 48500, instructors: 3, paidOn: 'Dec 1, 2025' },
  { month: 'October 2025', total: 45000, instructors: 2, paidOn: 'Nov 1, 2025' },
]

// Export columns configuration
const payoutExportColumns: ExportColumn[] = [
  { key: 'instructor', header: 'Instructor' },
  { key: 'period', header: 'Period' },
  { key: 'classes', header: 'Classes' },
  { key: 'amount', header: 'Amount', formatter: formatters.currency },
  { key: 'status', header: 'Status', formatter: formatters.capitalize },
  { key: 'paidOn', header: 'Paid On', formatter: formatters.date },
]

type Tab = 'payouts' | 'rules' | 'history'

export default function PayoutsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('payouts')
  const [showExportModal, setShowExportModal] = useState(false)

  const totalPending = payouts
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)

  const totalPaidThisMonth = payouts
    .filter((p) => p.status === 'paid' && p.period.includes('December'))
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Export Payouts"
        description="Download payout data as CSV or JSON"
        data={payouts}
        columns={payoutExportColumns}
        filename="astrayoga_payouts"
        showDateFilter={true}
      />

      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Instructor Payouts</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage instructor compensation and payout rules
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="secondary" 
            icon={Download}
            onClick={() => setShowExportModal(true)}
          >
            Export
          </Button>
          <Link href="/payouts/rules/new">
            <Button variant="primary" icon={Settings}>
              Payout Rules
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Pending Payouts"
          value={`₹${totalPending.toLocaleString()}`}
          subtitle="2 instructors"
          icon={Clock}
          accent
        />
        <StatCard
          title="Paid This Month"
          value={`₹${totalPaidThisMonth.toLocaleString()}`}
          subtitle="December 2025"
          icon={CheckCircle}
        />
        <StatCard
          title="Active Instructors"
          value="3"
          icon={User}
        />
        <StatCard
          title="Avg. Payout"
          value="₹17,800"
          subtitle="per instructor/month"
          icon={IndianRupee}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-card p-1 shadow-card w-fit">
        <button
          onClick={() => setActiveTab('payouts')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'payouts'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Current Payouts
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'rules'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Payout Rules
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'history'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          History
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'payouts' && (
        <Card padding="none">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-sage-tint/50">
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Instructor
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Period
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Classes
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Amount
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Status
                  </th>
                  <th className="px-5 py-3 text-right text-body-sm font-medium text-text-secondary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payouts.map((payout, index) => (
                  <tr
                    key={payout.id}
                    className="hover:bg-sage-tint/30 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={payout.instructor} size="sm" />
                        <span className="text-body font-medium text-text-primary">
                          {payout.instructor}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-body text-text-secondary">{payout.period}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-body text-text-primary">{payout.classes}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-financial text-text-primary">
                        ₹{payout.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {payout.status === 'paid' ? (
                        <div className="flex items-center gap-2">
                          <Badge variant="success">Paid</Badge>
                          <span className="text-body-sm text-text-secondary">
                            {payout.paidOn ? new Date(payout.paidOn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}
                          </span>
                        </div>
                      ) : (
                        <Badge variant="warning">Pending</Badge>
                      )}
                    </td>
                    <td className="px-5 py-4 text-right">
                      {payout.status === 'pending' && (
                        <Button variant="secondary" size="sm">
                          Mark Paid
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pending Summary */}
          {totalPending > 0 && (
            <div className="p-5 border-t border-border bg-status-warning/5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-body font-medium text-text-primary">
                    Total Pending Payouts
                  </p>
                  <p className="text-body-sm text-text-secondary">
                    {payouts.filter((p) => p.status === 'pending').length} instructors
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-2xl font-semibold text-terracotta">
                    ₹{totalPending.toLocaleString()}
                  </p>
                  <Button variant="primary">
                    Pay All
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Card>
      )}

      {activeTab === 'rules' && (
        <div className="space-y-4">
          {payoutRules.map((rule, index) => (
            <Card
              key={rule.id}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={rule.instructor} size="lg" />
                  <div>
                    <h3 className="text-h3 text-text-primary">{rule.instructor}</h3>
                    <p className="text-body-sm text-text-secondary">
                      Effective from {rule.effectiveFrom}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-body-sm text-text-secondary">
                      {rule.type === 'per-class' ? 'Per Class' : 'Monthly Fixed'}
                    </p>
                    <p className="text-2xl font-semibold text-sage-deep">
                      ₹{rule.amount.toLocaleString()}
                    </p>
                  </div>
                  <Link href={`/payouts/rules/${rule.id}/edit`}>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}

          <Card className="border-dashed border-2 border-border hover:border-sage transition-colors cursor-pointer">
            <Link href="/payouts/rules/new" className="flex items-center justify-center gap-2 py-4">
              <Settings className="h-5 w-5 text-text-secondary" />
              <span className="text-body text-text-secondary">Add Payout Rule</span>
            </Link>
          </Card>
        </div>
      )}

      {activeTab === 'history' && (
        <Card padding="none">
          <div className="divide-y divide-border">
            {payoutHistory.map((month, index) => (
              <div
                key={month.month}
                className="p-5 flex items-center justify-between hover:bg-sage-tint/30 transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-sage-tint flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-sage-deep" />
                  </div>
                  <div>
                    <h3 className="text-body font-medium text-text-primary">{month.month}</h3>
                    <p className="text-body-sm text-text-secondary">
                      {month.instructors} instructors · Paid on {month.paidOn}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-financial text-text-primary">
                    ₹{month.total.toLocaleString()}
                  </p>
                  <ChevronRight className="h-5 w-5 text-text-secondary" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
