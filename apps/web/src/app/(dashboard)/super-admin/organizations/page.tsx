'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
    Building2,
    Search,
    Filter,
    MoreVertical,
    ExternalLink,
    MapPin,
    Users,
    Calendar,
    Loader2,
    AlertTriangle,
    Download,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, SkeletonCard, Pagination } from '@/components/ui'
import { useSuperAdminOrganizations } from '@/hooks/useSuperAdmin'
import { MOCK_ORGANIZATIONS } from '@/lib/mock-data'
import { exportToCSV, formatCurrencyForExport, formatDateForExport, type ExportColumn } from '@/lib/utils/export'

function formatDate(date: string): string {
    const d = new Date(date)
    return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}

export default function SuperAdminOrganizations() {
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')
    const [page, setPage] = useState(1)
    const [pageSize, setPageSize] = useState(10)

    // Fetch organizations from API
    const { data: organizationsData, isLoading: organizationsLoading, error: organizationsError } = useSuperAdminOrganizations({
        search: searchTerm || undefined,
        status: statusFilter === 'all' ? undefined : statusFilter,
        page,
        limit: pageSize,
    })

    // Transform API organizations data
    const organizations = useMemo(() => {
        const displayData = organizationsData?.items?.length ? organizationsData : MOCK_ORGANIZATIONS
        if (!displayData?.items) return []

        return displayData.items.map((org: any) => ({
            id: org.id,
            name: org.name,
            subscription: 'Standard', // Would need subscription data
            billing: 'Monthly', // Would need subscription data
            status: org.isActive ? 'active' : 'inactive',
            locations: org._count?.locations || 0,
            clients: org._count?.users || 0,
            joined: formatDate(org.createdAt),
            revenue: org.revenue || 0,
            email: org.email || '',
        }))
    }, [organizationsData])

    const filteredOrganizations = organizations

    // Export to CSV
    const handleExport = () => {
        const columns: ExportColumn<typeof organizations[0]>[] = [
            { key: 'name', header: 'Organization Name' },
            { key: 'email', header: 'Email' },
            { key: 'status', header: 'Status' },
            { key: 'locations', header: 'Locations' },
            { key: 'clients', header: 'Clients' },
            {
                key: 'revenue',
                header: 'Revenue',
                formatter: (value) => formatCurrencyForExport(value)
            },
            { key: 'joined', header: 'Joined Date' },
        ]

        exportToCSV(organizations, columns, `organizations-${new Date().toISOString().split('T')[0]}.csv`)
    }

    const pagination = organizationsData ? {
        page: organizationsData.page,
        totalPages: organizationsData.totalPages,
        total: organizationsData.total
    } : undefined

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Organizations</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Manage all studios and partners on the AstraYoga platform
                    </p>
                </div>
                <Button variant="primary">Add New Organization</Button>
            </div>

            {/* Error State */}
            {organizationsError && (
                <Card className="border-status-error/20 bg-status-error/5">
                    <div className="flex items-center gap-3 p-4">
                        <AlertTriangle className="h-5 w-5 text-status-error" />
                        <div>
                            <p className="text-body font-medium text-status-error">Failed to load organizations</p>
                            <p className="text-body-sm text-text-secondary">
                                {organizationsError instanceof Error ? organizationsError.message : 'Please try again later'}
                            </p>
                        </div>
                    </div>
                </Card>
            )}

            {/* Filters */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                        <input
                            type="text"
                            placeholder="Search by organization name, email..."
                            className="w-full pl-10 pr-4 py-2 bg-sand rounded-lg border-none focus:ring-2 focus:ring-sage"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <div className="flex items-center bg-white rounded-lg border border-border overflow-hidden">
                            {(['all', 'active', 'inactive'] as const).map((status) => (
                                <button
                                    key={status}
                                    onClick={() => {
                                        setStatusFilter(status)
                                        setPage(1) // Reset to first page on filter change
                                    }}
                                    className={`px-4 py-2 text-body-sm font-medium transition-all capitalize ${statusFilter === status
                                        ? 'bg-sage text-white'
                                        : 'text-text-secondary hover:bg-sage-tint'
                                        }`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                        <Button variant="secondary" icon={Download} onClick={handleExport} disabled={!organizations || organizations.length === 0}>
                            Export CSV
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Grid of Organizations */}
            {organizationsLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[1, 2, 3, 4].map((i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : filteredOrganizations.length === 0 ? (
                <Card className="text-center py-12">
                    <p className="text-body text-text-secondary">No organizations found</p>
                </Card>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredOrganizations.map((org) => (
                            <Card key={org.id} className="hover:shadow-soft transition-all duration-300">
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <div className="h-14 w-14 bg-sage-tint rounded-2xl flex items-center justify-center">
                                            <Building2 className="h-7 w-7 text-sage-deep" />
                                        </div>
                                        <div>
                                            <h3 className="text-h3 text-text-primary">{org.name}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <Badge variant={org.status === 'active' ? 'success' : org.status === 'pending' ? 'warning' : 'error'}>
                                                    {org.status}
                                                </Badge>
                                                <span className="text-xs text-text-secondary">Joined {org.joined}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                        <MoreVertical className="h-5 w-5 text-text-disabled" />
                                    </Button>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mt-6">
                                    <div className="p-3 bg-sand rounded-xl">
                                        <p className="text-xs text-text-secondary mb-1">Subscription</p>
                                        <p className="text-body font-semibold text-text-primary">{org.subscription}</p>
                                        <p className="text-[10px] text-text-disabled uppercase tracking-wider">{org.billing} BILLING</p>
                                    </div>
                                    <div className="p-3 bg-sand rounded-xl">
                                        <p className="text-xs text-text-secondary mb-1">Total Revenue</p>
                                        <p className="text-body font-semibold text-text-primary">
                                            {typeof org.revenue === 'number' ? `₹${org.revenue.toLocaleString()}` : org.revenue}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 mt-6 pt-6 border-t border-border">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-text-disabled" />
                                        <span className="text-body-sm text-text-secondary">{org.locations} Locations</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Users className="h-4 w-4 text-text-disabled" />
                                        <span className="text-body-sm text-text-secondary">{org.clients} Clients</span>
                                    </div>
                                </div>

                                <div className="flex gap-3 mt-6">
                                    <Button variant="secondary" className="flex-1" icon={ExternalLink}>View Dashboard</Button>
                                    <Button variant="secondary" className="flex-1">Manage Billing</Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
