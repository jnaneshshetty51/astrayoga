'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Download,
  Filter,
  Calendar,
  BarChart3,
  FileText,
  Table,
  PieChart,
  CheckCircle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Input } from '@/components/ui'
import { exportData } from '@/utils/export'

// Report types
const reportTypes = [
  { id: 'revenue', name: 'Revenue Report', icon: BarChart3, description: 'Revenue breakdown by period, category, and source' },
  { id: 'clients', name: 'Client Report', icon: Table, description: 'Client list with membership status and activity' },
  { id: 'attendance', name: 'Attendance Report', icon: Calendar, description: 'Class attendance and instructor utilization' },
  { id: 'retention', name: 'Retention Report', icon: PieChart, description: 'Cohort analysis and churn metrics' },
]

// Available columns per report type
const reportColumns: Record<string, { id: string; name: string; default: boolean }[]> = {
  revenue: [
    { id: 'date', name: 'Date', default: true },
    { id: 'category', name: 'Category', default: true },
    { id: 'amount', name: 'Amount', default: true },
    { id: 'client', name: 'Client Name', default: false },
    { id: 'plan', name: 'Plan Type', default: true },
    { id: 'paymentMethod', name: 'Payment Method', default: false },
  ],
  clients: [
    { id: 'name', name: 'Client Name', default: true },
    { id: 'email', name: 'Email', default: true },
    { id: 'phone', name: 'Phone', default: true },
    { id: 'joinDate', name: 'Join Date', default: true },
    { id: 'plan', name: 'Current Plan', default: true },
    { id: 'status', name: 'Status', default: true },
    { id: 'totalRevenue', name: 'Total Revenue', default: false },
    { id: 'lastVisit', name: 'Last Visit', default: false },
  ],
  attendance: [
    { id: 'date', name: 'Date', default: true },
    { id: 'class', name: 'Class Name', default: true },
    { id: 'instructor', name: 'Instructor', default: true },
    { id: 'capacity', name: 'Capacity', default: true },
    { id: 'attendance', name: 'Attendance', default: true },
    { id: 'occupancyRate', name: 'Occupancy Rate', default: true },
  ],
  retention: [
    { id: 'cohort', name: 'Cohort Month', default: true },
    { id: 'initialCount', name: 'Initial Count', default: true },
    { id: 'month1', name: 'Month 1 %', default: true },
    { id: 'month2', name: 'Month 2 %', default: true },
    { id: 'month3', name: 'Month 3 %', default: true },
    { id: 'month6', name: 'Month 6 %', default: true },
  ],
}

// Mock data for preview
const mockReportData = {
  revenue: [
    { date: '2026-01-02', category: 'Membership', amount: 4500, client: 'Neha Gupta', plan: 'Premium Monthly', paymentMethod: 'UPI' },
    { date: '2026-01-02', category: 'Membership', amount: 4500, client: 'Arjun Reddy', plan: 'Premium Monthly', paymentMethod: 'Card' },
    { date: '2026-01-01', category: 'Drop-in', amount: 500, client: 'Sanjay Kapoor', plan: 'Single Class', paymentMethod: 'Cash' },
  ],
  clients: [
    { name: 'Neha Gupta', email: 'neha@email.com', phone: '9876500008', joinDate: '2024-01-15', plan: 'Premium Monthly', status: 'Active', totalRevenue: 72000, lastVisit: '2026-01-02' },
    { name: 'Arjun Reddy', email: 'arjun@email.com', phone: '9876500001', joinDate: '2024-03-01', plan: 'Premium Monthly', status: 'Active', totalRevenue: 54000, lastVisit: '2026-01-01' },
  ],
  attendance: [
    { date: '2026-01-02', class: 'Morning Flow', instructor: 'Priya Sharma', capacity: 15, attendance: 14, occupancyRate: 93 },
    { date: '2026-01-02', class: 'Power Yoga', instructor: 'Arjun Reddy', capacity: 12, attendance: 10, occupancyRate: 83 },
  ],
  retention: [
    { cohort: 'Jul 2025', initialCount: 25, month1: 100, month2: 88, month3: 80, month6: 68 },
    { cohort: 'Aug 2025', initialCount: 30, month1: 100, month2: 85, month3: 78, month6: 65 },
  ],
}

export default function CustomReportsPage() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [dateRange, setDateRange] = useState({ start: '2026-01-01', end: '2026-01-31' })
  const [selectedColumns, setSelectedColumns] = useState<string[]>([])
  const [exportFormat, setExportFormat] = useState<'csv' | 'json'>('csv')
  const [showPreview, setShowPreview] = useState(false)

  const handleSelectType = (typeId: string) => {
    setSelectedType(typeId)
    setSelectedColumns(
      reportColumns[typeId]?.filter((c) => c.default).map((c) => c.id) || []
    )
    setShowPreview(false)
  }

  const toggleColumn = (columnId: string) => {
    setSelectedColumns((prev) =>
      prev.includes(columnId)
        ? prev.filter((c) => c !== columnId)
        : [...prev, columnId]
    )
  }

  const handleExport = () => {
    if (!selectedType) return

    const data = mockReportData[selectedType as keyof typeof mockReportData] as any[]
    const columns = reportColumns[selectedType]
      .filter((c) => selectedColumns.includes(c.id))
      .map((c) => ({ key: c.id, header: c.name }))

    exportData(
      data,
      columns,
      `astrayoga-${selectedType}-report`,
      exportFormat
    )
  }

  const getPreviewData = () => {
    if (!selectedType) return []
    return mockReportData[selectedType as keyof typeof mockReportData].slice(0, 5)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/analytics" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Custom Reports</h1>
          <p className="text-body text-text-secondary mt-1">
            Build and export customized reports
          </p>
        </div>
      </div>

      {/* Report Type Selection */}
      <div>
        <h2 className="text-h3 text-text-primary mb-4">1. Select Report Type</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {reportTypes.map((type) => {
            const Icon = type.icon
            const isSelected = selectedType === type.id
            return (
              <Card
                key={type.id}
                className={`cursor-pointer transition-all ${isSelected ? 'ring-2 ring-sage bg-sage-tint/30' : 'hover:shadow-card-hover'
                  }`}
                onClick={() => handleSelectType(type.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-sage text-white' : 'bg-sage-tint'}`}>
                    <Icon className={`h-5 w-5 ${isSelected ? 'text-white' : 'text-sage-deep'}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{type.name}</h3>
                      {isSelected && <CheckCircle className="h-4 w-4 text-sage" />}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">{type.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {selectedType && (
        <>
          {/* Date Range */}
          <Card>
            <h2 className="text-h3 text-text-primary mb-4">2. Select Date Range</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-label text-text-secondary mb-2">Start Date</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage"
                />
              </div>
              <div>
                <label className="block text-label text-text-secondary mb-2">End Date</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage"
                />
              </div>
              <div>
                <label className="block text-label text-text-secondary mb-2">Quick Select</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setDateRange({ start: '2026-01-01', end: '2026-01-31' })}
                    className="px-3 py-2 bg-sage-tint text-sage-deep rounded-button text-body-sm hover:bg-sage-soft"
                  >
                    This Month
                  </button>
                  <button
                    onClick={() => setDateRange({ start: '2025-10-01', end: '2025-12-31' })}
                    className="px-3 py-2 bg-sage-tint text-sage-deep rounded-button text-body-sm hover:bg-sage-soft"
                  >
                    Last Quarter
                  </button>
                </div>
              </div>
            </div>
          </Card>

          {/* Column Selection */}
          <Card>
            <h2 className="text-h3 text-text-primary mb-4">3. Select Columns</h2>
            <div className="flex flex-wrap gap-2">
              {reportColumns[selectedType]?.map((column) => {
                const isSelected = selectedColumns.includes(column.id)
                return (
                  <button
                    key={column.id}
                    onClick={() => toggleColumn(column.id)}
                    className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${isSelected
                      ? 'bg-sage text-white'
                      : 'bg-white border border-border text-text-secondary hover:bg-sage-tint'
                      }`}
                  >
                    {isSelected && <CheckCircle className="h-3 w-3 inline mr-1" />}
                    {column.name}
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Export Options */}
          <Card>
            <h2 className="text-h3 text-text-primary mb-4">4. Export Options</h2>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <label className="block text-label text-text-secondary mb-2">Format</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setExportFormat('csv')}
                      className={`px-4 py-2 rounded-button text-body-sm font-medium transition-all ${exportFormat === 'csv'
                        ? 'bg-sage text-white'
                        : 'bg-white border border-border text-text-secondary hover:bg-sage-tint'
                        }`}
                    >
                      CSV
                    </button>
                    <button
                      onClick={() => setExportFormat('json')}
                      className={`px-4 py-2 rounded-button text-body-sm font-medium transition-all ${exportFormat === 'json'
                        ? 'bg-sage text-white'
                        : 'bg-white border border-border text-text-secondary hover:bg-sage-tint'
                        }`}
                    >
                      JSON
                    </button>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="secondary" onClick={() => setShowPreview(!showPreview)}>
                  {showPreview ? 'Hide Preview' : 'Show Preview'}
                </Button>
                <Button variant="primary" icon={Download} onClick={handleExport}>
                  Export Report
                </Button>
              </div>
            </div>
          </Card>

          {/* Preview */}
          {showPreview && (
            <Card>
              <CardHeader title="Preview" subtitle="Sample data (first 5 rows)" />
              <div className="mt-4 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left border-b border-border">
                      {reportColumns[selectedType]
                        ?.filter((c) => selectedColumns.includes(c.id))
                        .map((column) => (
                          <th key={column.id} className="pb-3 pr-4 text-body-sm text-text-secondary font-medium">
                            {column.name}
                          </th>
                        ))}
                    </tr>
                  </thead>
                  <tbody>
                    {getPreviewData().map((row: any, index) => (
                      <tr key={index} className="border-b border-border">
                        {reportColumns[selectedType]
                          ?.filter((c) => selectedColumns.includes(c.id))
                          .map((column) => (
                            <td key={column.id} className="py-3 pr-4 text-body text-text-primary">
                              {column.id === 'amount' || column.id === 'totalRevenue'
                                ? `₹${row[column.id]?.toLocaleString()}`
                                : column.id === 'occupancyRate'
                                  ? `${row[column.id]}%`
                                  : row[column.id] || '-'}
                            </td>
                          ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </>
      )}

      {/* Saved Reports */}
      <Card>
        <CardHeader title="Saved Report Templates" />
        <div className="mt-4 text-center py-8 text-text-secondary">
          <FileText className="h-12 w-12 mx-auto mb-3 text-text-disabled" />
          <p className="text-body">No saved templates yet</p>
          <p className="text-body-sm">Build a report above and save it for quick access</p>
        </div>
      </Card>
    </div>
  )
}

