'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Shield,
  Search,
  Filter,
  Download,
  Clock,
  User,
  IndianRupee,
  Settings,
  Users,
  Calendar,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock audit logs
const auditLogs = [
  {
    id: 1,
    action: 'Payment Received',
    category: 'financial',
    user: 'System',
    details: 'Payment of ₹3,500 from Neha Gupta processed via Razorpay',
    timestamp: '2026-01-02 11:45 AM',
    ip: 'System',
  },
  {
    id: 2,
    action: 'Membership Updated',
    category: 'client',
    user: 'Priya Sharma',
    details: 'Extended membership for Arjun Reddy by 7 days (grace period)',
    timestamp: '2026-01-02 10:30 AM',
    ip: '192.168.1.45',
  },
  {
    id: 3,
    action: 'Payout Rule Modified',
    category: 'financial',
    user: 'Priya Sharma',
    details: 'Changed Ananya Kumar payout from ₹500 to ₹550 per class',
    timestamp: '2026-01-02 09:15 AM',
    ip: '192.168.1.45',
  },
  {
    id: 4,
    action: 'Class Cancelled',
    category: 'operations',
    user: 'Ananya Kumar',
    details: 'Cancelled Evening Yoga on Jan 3 (Instructor unavailable)',
    timestamp: '2026-01-01 06:00 PM',
    ip: '192.168.1.78',
  },
  {
    id: 5,
    action: 'Settings Changed',
    category: 'system',
    user: 'Priya Sharma',
    details: 'Updated cancellation policy: 6 hours → 12 hours minimum notice',
    timestamp: '2026-01-01 02:30 PM',
    ip: '192.168.1.45',
  },
  {
    id: 6,
    action: 'User Login',
    category: 'access',
    user: 'Priya Sharma',
    details: 'Successful login from new device',
    timestamp: '2026-01-01 09:00 AM',
    ip: '103.87.45.12',
  },
  {
    id: 7,
    action: 'Refund Processed',
    category: 'financial',
    user: 'Priya Sharma',
    details: 'Refund of ₹1,500 to Vikram Joshi (partial cancellation)',
    timestamp: '2025-12-31 04:00 PM',
    ip: '192.168.1.45',
  },
  {
    id: 8,
    action: 'Role Changed',
    category: 'access',
    user: 'Priya Sharma',
    details: 'Promoted Meera Singh to Location Manager',
    timestamp: '2025-12-31 11:00 AM',
    ip: '192.168.1.45',
  },
]

const categories = ['All', 'Financial', 'Client', 'Operations', 'System', 'Access']

export default function AuditLogsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLogs = auditLogs.filter((log) => {
    const matchesCategory = selectedCategory === 'All' ||
      log.category.toLowerCase() === selectedCategory.toLowerCase()
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'financial':
        return IndianRupee
      case 'client':
        return Users
      case 'operations':
        return Calendar
      case 'system':
        return Settings
      case 'access':
        return User
      default:
        return Clock
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'financial':
        return <Badge variant="success" size="sm">Financial</Badge>
      case 'client':
        return <Badge variant="info" size="sm">Client</Badge>
      case 'operations':
        return <Badge variant="warning" size="sm">Operations</Badge>
      case 'system':
        return <Badge variant="neutral" size="sm">System</Badge>
      case 'access':
        return <Badge variant="error" size="sm">Access</Badge>
      default:
        return <Badge variant="neutral" size="sm">{category}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sage-tint rounded-lg">
              <Shield className="h-5 w-5 text-sage-deep" />
            </div>
            <div>
              <h1 className="text-h1 text-text-primary">Audit Logs</h1>
              <p className="text-body text-text-secondary">
                Track all changes and actions in your organization
              </p>
            </div>
          </div>
        </div>
        <Button variant="secondary" icon={Download}>
          Export Logs
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <p className="text-body-sm text-text-secondary">Total Logs (30 days)</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">1,247</p>
        </Card>
        <Card className="bg-status-success/5 border-status-success/20">
          <p className="text-body-sm text-text-secondary">Financial Changes</p>
          <p className="text-2xl font-semibold text-status-success mt-1">89</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">User Actions</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">456</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">System Events</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">702</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {category}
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

      {/* Logs List */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader title="Activity Log" subtitle={`${filteredLogs.length} entries`} />
        </div>
        <div className="divide-y divide-border">
          {filteredLogs.map((log) => {
            const CategoryIcon = getCategoryIcon(log.category)
            return (
              <div key={log.id} className="p-5 hover:bg-sage-tint/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`p-2 rounded-lg ${
                      log.category === 'financial' ? 'bg-status-success/10' :
                      log.category === 'access' ? 'bg-status-error/10' : 'bg-sage-tint'
                    }`}>
                      <CategoryIcon className={`h-5 w-5 ${
                        log.category === 'financial' ? 'text-status-success' :
                        log.category === 'access' ? 'text-status-error' : 'text-sage-deep'
                      }`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-body font-medium text-text-primary">{log.action}</h3>
                        {getCategoryBadge(log.category)}
                      </div>
                      <p className="text-body-sm text-text-secondary mt-1">{log.details}</p>
                      <div className="flex items-center gap-4 mt-2 text-body-sm text-text-disabled">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {log.user}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {log.timestamp}
                        </span>
                        <span>IP: {log.ip}</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                    <ChevronRight className="h-4 w-4 text-text-disabled" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Security Notice */}
      <Card className="bg-status-warning/5 border-status-warning/20">
        <div className="flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-status-warning flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-body font-medium text-text-primary">Data Retention Policy</p>
            <p className="text-body-sm text-text-secondary mt-1">
              Audit logs are retained for 365 days. For compliance requirements, you can export
              logs to your own storage. Financial transaction logs are retained indefinitely.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

