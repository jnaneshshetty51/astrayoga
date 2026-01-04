'use client'

import { useState, useMemo } from 'react'
import {
  CreditCard,
  Building2,
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  MoreVertical,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, StatCard, SkeletonCard } from '@/components/ui'
import { useSubscriptions } from '@/hooks/useSuperAdmin'

export default function SuperAdminBillingPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive' | 'pending' | 'suspended'>('all')

  // Fetch subscriptions from API
  const { data: subscriptionsData, isLoading: subscriptionsLoading, error: subscriptionsError } = useSubscriptions({
    status: statusFilter !== 'all' ? statusFilter : undefined,
  })

  // Transform API subscriptions data
  const subscriptions = useMemo(() => {
    if (!subscriptionsData) return []

    return subscriptionsData.map((sub) => {
      // Format next billing date (simplified - would need subscription model for real dates)
      const nextBilling = new Date(sub.createdAt)
      nextBilling.setMonth(nextBilling.getMonth() + 1)

      return {
        id: sub.id,
        organization: sub.organization.name,
        plan: 'Standard', // Would need subscription plan data
        billing: 'Monthly', // Would need subscription billing cycle
        price: 0, // Would need subscription price
        status: sub.status,
        nextBilling: nextBilling.toISOString().split('T')[0],
        totalBilled: 0, // Would need payment history per org
        locations: sub.locations,
        clients: sub.clients,
      }
    })
  }, [subscriptionsData])

  const filteredSubscriptions = subscriptions.filter((sub) => {
    if (searchQuery && !sub.organization.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false
    }
    if (statusFilter !== 'all' && sub.status !== statusFilter) {
      return false
    }
    return true
  })

  // Calculate stats
  const planStats = useMemo(() => {
    const active = filteredSubscriptions.filter(s => s.status === 'active').length
    const inactive = filteredSubscriptions.filter(s => s.status === 'inactive').length
    return {
      totalRevenue: filteredSubscriptions.reduce((sum, s) => sum + s.totalBilled, 0),
      monthlyRecurring: 0, // Would need subscription pricing
      yearlyRecurring: 0,
      activeSubscriptions: active,
      pendingSubscriptions: 0,
      suspendedSubscriptions: inactive,
    }
  }, [filteredSubscriptions])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Subscriptions</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage all organization subscriptions and billing
          </p>
        </div>
        <Button variant="secondary">Generate Report</Button>
      </div>

      {/* Error State */}
      {subscriptionsError && (
        <Card className="border-status-error/20 bg-status-error/5">
          <div className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-status-error" />
            <div>
              <p className="text-body font-medium text-status-error">Failed to load subscriptions</p>
              <p className="text-body-sm text-text-secondary">
                {subscriptionsError instanceof Error ? subscriptionsError.message : 'Please try again later'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats */}
      {subscriptionsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            title="Total Organizations"
            value={filteredSubscriptions.length.toString()}
            icon={CreditCard}
          />
          <StatCard
            title="Active Organizations"
            value={planStats.activeSubscriptions.toString()}
            icon={CheckCircle}
          />
          <StatCard
            title="Inactive Organizations"
            value={planStats.suspendedSubscriptions.toString()}
            icon={AlertTriangle}
          />
          <StatCard
            title="Total Subscriptions"
            value={subscriptionsData?.length.toString() || '0'}
            icon={TrendingUp}
            subtitle="All time"
          />
        </div>
      )}

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Search organizations..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'active', 'pending', 'suspended'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all capitalize ${statusFilter === status
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
                  }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Subscriptions Grid */}
      {subscriptionsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filteredSubscriptions.length === 0 ? (
        <Card className="text-center py-12">
          <p className="text-body text-text-secondary">No subscriptions found</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSubscriptions.map((subscription) => (
            <Card key={subscription.id} className="hover:shadow-soft transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-sage-tint rounded-xl flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-sage-deep" />
                  </div>
                  <div>
                    <h3 className="text-body font-semibold text-text-primary">{subscription.organization}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        variant={
                          subscription.status === 'active'
                            ? 'success'
                            : subscription.status === 'pending'
                              ? 'warning'
                              : subscription.status === 'suspended'
                                ? 'error'
                                : 'neutral'
                        }
                        size="sm"
                      >
                        {subscription.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                  <MoreVertical className="h-5 w-5 text-text-disabled" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-sand rounded-lg">
                  <div>
                    <p className="text-body-sm text-text-secondary">Plan</p>
                    <p className="text-body font-semibold text-text-primary">{subscription.plan}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-body-sm text-text-secondary">Price</p>
                    <p className="text-body font-semibold text-text-primary">
                      ₹{subscription.price.toLocaleString()}
                      <span className="text-body-sm text-text-secondary">/{subscription.billing === 'Monthly' ? 'mo' : 'yr'}</span>
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-sage-tint/30 rounded-lg">
                    <p className="text-body-sm text-text-secondary mb-1">Locations</p>
                    <p className="text-h3 text-text-primary">{subscription.locations}</p>
                  </div>
                  <div className="p-3 bg-sage-tint/30 rounded-lg">
                    <p className="text-body-sm text-text-secondary mb-1">Clients</p>
                    <p className="text-h3 text-text-primary">{subscription.clients}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div>
                    <p className="text-body-sm text-text-secondary">Next Billing</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4 text-text-disabled" />
                      <span className="text-body-sm font-medium text-text-primary">{subscription.nextBilling}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-body-sm text-text-secondary">Total Billed</p>
                    <p className="text-body font-semibold text-text-primary">
                      ₹{subscription.totalBilled.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="secondary" className="flex-1" size="sm">
                    View Details
                  </Button>
                  <Button variant="secondary" className="flex-1" size="sm">
                    Manage
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

