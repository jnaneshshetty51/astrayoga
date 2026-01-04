'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Shield,
  Search,
  Clock,
  User,
  Monitor,
  Smartphone,
  MapPin,
  CheckCircle,
  XCircle,
  AlertTriangle,
  LogIn,
  LogOut,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock access logs
const accessLogs = [
  {
    id: 1,
    user: 'Priya Sharma',
    email: 'priya@astrayoga.com',
    action: 'login',
    device: 'MacBook Pro',
    deviceType: 'desktop',
    location: 'Bangalore, India',
    ip: '103.87.45.12',
    timestamp: '2026-01-02 09:00 AM',
    status: 'success',
  },
  {
    id: 2,
    user: 'Ananya Kumar',
    email: 'ananya@astrayoga.com',
    action: 'login',
    device: 'iPhone 14',
    deviceType: 'mobile',
    location: 'Bangalore, India',
    ip: '103.87.45.15',
    timestamp: '2026-01-02 06:45 AM',
    status: 'success',
  },
  {
    id: 3,
    user: 'Arjun Reddy',
    email: 'arjun@astrayoga.com',
    action: 'logout',
    device: 'Chrome / Windows',
    deviceType: 'desktop',
    location: 'Bangalore, India',
    ip: '192.168.1.78',
    timestamp: '2026-01-01 08:00 PM',
    status: 'success',
  },
  {
    id: 4,
    user: 'Unknown',
    email: 'priya@astrayoga.com',
    action: 'login',
    device: 'Chrome / Linux',
    deviceType: 'desktop',
    location: 'Mumbai, India',
    ip: '156.78.23.45',
    timestamp: '2026-01-01 03:45 PM',
    status: 'failed',
    failReason: 'Invalid OTP',
  },
  {
    id: 5,
    user: 'Meera Singh',
    email: 'meera@astrayoga.com',
    action: 'login',
    device: 'Android App',
    deviceType: 'mobile',
    location: 'Bangalore, India',
    ip: '103.87.45.20',
    timestamp: '2026-01-01 10:30 AM',
    status: 'success',
  },
  {
    id: 6,
    user: 'Priya Sharma',
    email: 'priya@astrayoga.com',
    action: 'session_expired',
    device: 'MacBook Pro',
    deviceType: 'desktop',
    location: 'Bangalore, India',
    ip: '103.87.45.12',
    timestamp: '2025-12-31 06:00 PM',
    status: 'info',
  },
]

// Active sessions
const activeSessions = [
  {
    id: 1,
    user: 'Priya Sharma',
    device: 'MacBook Pro',
    deviceType: 'desktop',
    location: 'Bangalore',
    lastActive: '2 minutes ago',
    current: true,
  },
  {
    id: 2,
    user: 'Priya Sharma',
    device: 'iPhone 14',
    deviceType: 'mobile',
    location: 'Bangalore',
    lastActive: '1 hour ago',
    current: false,
  },
]

const filters = ['All', 'Login', 'Logout', 'Failed']

export default function AccessLogsPage() {
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLogs = accessLogs.filter((log) => {
    const matchesFilter = selectedFilter === 'All' ||
      (selectedFilter === 'Login' && log.action === 'login') ||
      (selectedFilter === 'Logout' && log.action === 'logout') ||
      (selectedFilter === 'Failed' && log.status === 'failed')
    const matchesSearch = log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.email.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge variant="success" size="sm">Success</Badge>
      case 'failed':
        return <Badge variant="error" size="sm">Failed</Badge>
      case 'info':
        return <Badge variant="info" size="sm">Info</Badge>
      default:
        return <Badge variant="neutral" size="sm">{status}</Badge>
    }
  }

  const getActionIcon = (action: string, status: string) => {
    if (status === 'failed') return <XCircle className="h-5 w-5 text-status-error" />
    switch (action) {
      case 'login':
        return <LogIn className="h-5 w-5 text-status-success" />
      case 'logout':
        return <LogOut className="h-5 w-5 text-text-secondary" />
      default:
        return <AlertTriangle className="h-5 w-5 text-status-warning" />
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
          <h1 className="text-h1 text-text-primary">User Access Logs</h1>
          <p className="text-body text-text-secondary mt-1">
            Monitor login history and active sessions
          </p>
        </div>
      </div>

      {/* Active Sessions */}
      <Card className="bg-sage-tint/30">
        <CardHeader title="Your Active Sessions" />
        <div className="mt-4 space-y-3">
          {activeSessions.map((session) => (
            <div key={session.id} className="flex items-center justify-between p-4 bg-white rounded-lg">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-sage-tint rounded-lg">
                  {session.deviceType === 'desktop' ? (
                    <Monitor className="h-5 w-5 text-sage-deep" />
                  ) : (
                    <Smartphone className="h-5 w-5 text-sage-deep" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-body font-medium text-text-primary">{session.device}</p>
                    {session.current && (
                      <Badge variant="success" size="sm">Current</Badge>
                    )}
                  </div>
                  <p className="text-body-sm text-text-secondary">
                    {session.location} · Last active {session.lastActive}
                  </p>
                </div>
              </div>
              {!session.current && (
                <Button variant="secondary" size="sm">
                  Revoke
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <p className="text-body-sm text-text-secondary">Total Logins (30 days)</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">156</p>
        </Card>
        <Card className="bg-status-success/5 border-status-success/20">
          <p className="text-body-sm text-status-success">Successful</p>
          <p className="text-2xl font-semibold text-status-success mt-1">148</p>
        </Card>
        <Card className="bg-status-error/5 border-status-error/20">
          <p className="text-body-sm text-status-error">Failed Attempts</p>
          <p className="text-2xl font-semibold text-status-error mt-1">8</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Unique Users</p>
          <p className="text-2xl font-semibold text-text-primary mt-1">17</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                selectedFilter === filter
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search by user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </div>
      </div>

      {/* Logs List */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader title="Login History" subtitle={`${filteredLogs.length} entries`} />
        </div>
        <div className="divide-y divide-border">
          {filteredLogs.map((log) => (
            <div key={log.id} className={`p-5 ${log.status === 'failed' ? 'bg-status-error/5' : 'hover:bg-sage-tint/30'} transition-colors`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    log.status === 'failed' ? 'bg-status-error/10' :
                    log.action === 'login' ? 'bg-status-success/10' : 'bg-sand'
                  }`}>
                    {getActionIcon(log.action, log.status)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-body font-medium text-text-primary">{log.user}</p>
                      {getStatusBadge(log.status)}
                    </div>
                    <p className="text-body-sm text-text-secondary">{log.email}</p>
                    {log.failReason && (
                      <p className="text-body-sm text-status-error mt-1">Reason: {log.failReason}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-body-sm text-text-secondary mb-1">
                    {log.deviceType === 'desktop' ? (
                      <Monitor className="h-4 w-4" />
                    ) : (
                      <Smartphone className="h-4 w-4" />
                    )}
                    {log.device}
                  </div>
                  <div className="flex items-center gap-2 text-body-sm text-text-disabled">
                    <MapPin className="h-3.5 w-3.5" />
                    {log.location}
                  </div>
                  <div className="flex items-center gap-2 text-body-sm text-text-disabled mt-1">
                    <Clock className="h-3.5 w-3.5" />
                    {log.timestamp}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Security Tip */}
      <Card className="bg-status-info/5 border-status-info/20">
        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-status-info flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-body font-medium text-text-primary">Security Recommendation</p>
            <p className="text-body-sm text-text-secondary mt-1">
              Review failed login attempts regularly. Multiple failures from unknown locations may indicate
              a security threat. Consider enabling IP restrictions for sensitive accounts.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

