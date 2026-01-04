'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Plus, Search, Filter, Users, MoreVertical, AlertTriangle } from 'lucide-react'
import { Button, Card, Badge, Avatar, SkeletonTable } from '@/components/ui'
import { useClients } from '@/hooks/useClients'
import { toast } from '@/lib/toast'

const filters = ['All', 'Active', 'Expiring Soon', 'Due', 'Expired']

export default function ClientsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch clients from API
  const { data: clientsData, isLoading: clientsLoading, error: clientsError } = useClients({
    search: searchQuery || undefined,
    status: activeFilter !== 'All' ? activeFilter.toLowerCase() : undefined,
  })

  // Transform API data to match UI format
  const clients = useMemo(() => {
    if (!clientsData) return []

    // Handle both array and paginated response
    const clientList = Array.isArray(clientsData) ? clientsData : clientsData.items

    return clientList.map((client) => {
      // Calculate expires in
      const membership = client.membership
      let expiresIn = 'No membership'
      if (membership) {
        const endDate = new Date(membership.endDate)
        const today = new Date()
        const diffTime = endDate.getTime() - today.getTime()
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

        if (diffDays < 0) {
          expiresIn = 'Expired'
        } else if (diffDays < 7) {
          expiresIn = `${diffDays} day${diffDays !== 1 ? 's' : ''}`
        } else if (diffDays < 30) {
          expiresIn = `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) !== 1 ? 's' : ''}`
        } else {
          expiresIn = `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) !== 1 ? 's' : ''}`
        }
      }

      return {
        id: client.id,
        name: client.name,
        phone: client.phone,
        membership: membership?.plan?.name || 'No membership',
        status: client.status,
        expiresIn,
        classes: client.totalClasses || 0,
        joinedDate: new Date(client.joinedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      }
    })
  }, [clientsData])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>
      case 'due':
        return <Badge variant="error">Due</Badge>
      case 'expired':
        return <Badge variant="warning">Expired</Badge>
      default:
        return <Badge variant="neutral">{status}</Badge>
    }
  }

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Clients</h1>
          <p className="text-body text-text-secondary mt-1">
            {clientsLoading
              ? 'Loading clients...'
              : `${clients.length} total clients · ${clients.filter((c) => c.status === 'active').length} active`}
          </p>
        </div>
        <Link href="/clients/new">
          <Button variant="primary" icon={Plus}>
            Add Client
          </Button>
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${activeFilter === filter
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
            placeholder="Search clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          />
        </div>
      </div>

      {/* Clients Table */}
      <Card padding="none">
        {clientsLoading ? (
          <div className="p-6">
            <SkeletonTable rows={5} cols={6} />
          </div>
        ) : clientsError ? (
          <div className="p-12 text-center">
            <AlertTriangle className="h-12 w-12 text-status-error mx-auto mb-4" />
            <h3 className="text-h3 text-text-primary mb-2">Error loading clients</h3>
            <p className="text-body text-text-secondary mb-6">
              {clientsError instanceof Error ? clientsError.message : 'Failed to load clients'}
            </p>
            <Button variant="primary" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-sage-tint/50">
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Client
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Membership
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Status
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Expires
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Classes
                  </th>
                  <th className="px-5 py-3 text-right text-body-sm font-medium text-text-secondary">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredClients.map((client, index) => (
                  <tr
                    key={client.id}
                    className="hover:bg-sage-tint/30 transition-colors animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar name={client.name} size="sm" />
                        <div>
                          <p className="text-body font-medium text-text-primary">
                            {client.name}
                          </p>
                          <p className="text-body-sm text-text-secondary">
                            {client.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-body text-text-primary">{client.membership}</p>
                    </td>
                    <td className="px-5 py-4">{getStatusBadge(client.status)}</td>
                    <td className="px-5 py-4">
                      <p
                        className={`text-body ${(client.status as any) === 'due' ? 'text-status-error' : 'text-text-secondary'
                          }`}
                      >
                        {client.expiresIn}
                      </p>
                      {(client as any).dueAmount && (
                        <p className="text-body-sm text-terracotta font-medium">
                          ₹{(client as any).dueAmount.toLocaleString()} due
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-body text-text-primary">{client.classes}</p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/clients/${client.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                        <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
                          <MoreVertical className="h-4 w-4 text-text-secondary" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Empty State */}
      {!clientsLoading && !clientsError && filteredClients.length === 0 && (
        <Card className="text-center py-12">
          <Users className="h-12 w-12 text-text-disabled mx-auto mb-4" />
          <h3 className="text-h3 text-text-primary mb-2">No clients found</h3>
          <p className="text-body text-text-secondary mb-6">
            {searchQuery
              ? `No clients match "${searchQuery}"`
              : 'Get started by adding your first client'}
          </p>
          <Link href="/clients/new">
            <Button variant="primary" icon={Plus}>
              Add Client
            </Button>
          </Link>
        </Card>
      )}
    </div>
  )
}

