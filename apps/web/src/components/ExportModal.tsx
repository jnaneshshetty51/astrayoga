'use client'

import { useState } from 'react'
import {
  X,
  Download,
  FileSpreadsheet,
  FileJson,
  FileText,
  FileType,
  CheckCircle,
  Calendar,
  Filter,
} from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'
import { ExportFormat, ExportColumn, exportData } from '@/utils/export'

interface ExportModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  description?: string
  data: Record<string, any>[]
  columns: ExportColumn[]
  filename: string
  // Optional date range filter
  showDateFilter?: boolean
}

export default function ExportModal({
  isOpen,
  onClose,
  title,
  description,
  data,
  columns,
  filename,
  showDateFilter = false,
}: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('csv')
  const [selectedColumns, setSelectedColumns] = useState<string[]>(
    columns.map((c) => c.key)
  )
  const [dateRange, setDateRange] = useState({
    from: '',
    to: '',
  })
  const [isExporting, setIsExporting] = useState(false)
  const [exportSuccess, setExportSuccess] = useState(false)

  if (!isOpen) return null

  const handleColumnToggle = (key: string) => {
    setSelectedColumns((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  const handleSelectAll = () => {
    setSelectedColumns(columns.map((c) => c.key))
  }

  const handleDeselectAll = () => {
    setSelectedColumns([])
  }

  const handleExport = async () => {
    if (selectedColumns.length === 0) return

    setIsExporting(true)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Filter columns based on selection
    const exportColumns = columns.filter((c) => selectedColumns.includes(c.key))

    // Filter data by date if needed
    let exportData_filtered = data
    if (showDateFilter && (dateRange.from || dateRange.to)) {
      exportData_filtered = data.filter((item) => {
        const itemDate = new Date(item.date || item.createdAt)
        if (dateRange.from && itemDate < new Date(dateRange.from)) return false
        if (dateRange.to && itemDate > new Date(dateRange.to)) return false
        return true
      })
    }

    // Export
    await exportData(exportData_filtered, exportColumns, filename, format)

    setIsExporting(false)
    setExportSuccess(true)

    // Reset after 2 seconds
    setTimeout(() => {
      setExportSuccess(false)
      onClose()
    }, 1500)
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-card max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl animate-scale-in">
        {/* Header */}
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-h2 text-text-primary">{title}</h2>
            {description && (
              <p className="text-body-sm text-text-secondary mt-1">{description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-text-secondary" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-6">
          {exportSuccess ? (
            // Success State
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-status-success/10 mx-auto flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-status-success" />
              </div>
              <h3 className="text-h3 text-text-primary mb-2">Export Complete!</h3>
              <p className="text-body text-text-secondary">
                Your file has been downloaded
              </p>
            </div>
          ) : (
            <>
              {/* Format Selection */}
              <div>
                <label className="text-label text-text-secondary block mb-3">
                  Export Format
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setFormat('csv')}
                    className={`p-4 rounded-lg border flex items-center gap-3 transition-all ${
                      format === 'csv'
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <FileSpreadsheet
                      className={`h-6 w-6 ${
                        format === 'csv' ? 'text-sage-deep' : 'text-text-secondary'
                      }`}
                    />
                    <div className="text-left">
                      <p
                        className={`text-body font-medium ${
                          format === 'csv' ? 'text-sage-deep' : 'text-text-primary'
                        }`}
                      >
                        CSV
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        Excel compatible
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => setFormat('json')}
                    className={`p-4 rounded-lg border flex items-center gap-3 transition-all ${
                      format === 'json'
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <FileJson
                      className={`h-6 w-6 ${
                        format === 'json' ? 'text-sage-deep' : 'text-text-secondary'
                      }`}
                    />
                    <div className="text-left">
                      <p
                        className={`text-body font-medium ${
                          format === 'json' ? 'text-sage-deep' : 'text-text-primary'
                        }`}
                      >
                        JSON
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        Developer friendly
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => setFormat('excel')}
                    className={`p-4 rounded-lg border flex items-center gap-3 transition-all ${
                      format === 'excel'
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <FileType
                      className={`h-6 w-6 ${
                        format === 'excel' ? 'text-sage-deep' : 'text-text-secondary'
                      }`}
                    />
                    <div className="text-left">
                      <p
                        className={`text-body font-medium ${
                          format === 'excel' ? 'text-sage-deep' : 'text-text-primary'
                        }`}
                      >
                        Excel
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        Formatted report
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => setFormat('pdf')}
                    className={`p-4 rounded-lg border flex items-center gap-3 transition-all ${
                      format === 'pdf'
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <FileText
                      className={`h-6 w-6 ${
                        format === 'pdf' ? 'text-sage-deep' : 'text-text-secondary'
                      }`}
                    />
                    <div className="text-left">
                      <p
                        className={`text-body font-medium ${
                          format === 'pdf' ? 'text-sage-deep' : 'text-text-primary'
                        }`}
                      >
                        PDF
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        Print ready
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Date Range (optional) */}
              {showDateFilter && (
                <div>
                  <label className="text-label text-text-secondary block mb-3">
                    Date Range (Optional)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-body-sm text-text-secondary block mb-1">
                        From
                      </label>
                      <input
                        type="date"
                        value={dateRange.from}
                        onChange={(e) =>
                          setDateRange((prev) => ({ ...prev, from: e.target.value }))
                        }
                        className="w-full px-3 py-2 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                      />
                    </div>
                    <div>
                      <label className="text-body-sm text-text-secondary block mb-1">
                        To
                      </label>
                      <input
                        type="date"
                        value={dateRange.to}
                        onChange={(e) =>
                          setDateRange((prev) => ({ ...prev, to: e.target.value }))
                        }
                        className="w-full px-3 py-2 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Column Selection */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-label text-text-secondary">
                    Columns to Export
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={handleSelectAll}
                      className="text-body-sm text-sage-deep hover:underline"
                    >
                      Select All
                    </button>
                    <span className="text-text-disabled">|</span>
                    <button
                      onClick={handleDeselectAll}
                      className="text-body-sm text-sage-deep hover:underline"
                    >
                      Deselect All
                    </button>
                  </div>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {columns.map((column) => (
                    <label
                      key={column.key}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                        selectedColumns.includes(column.key)
                          ? 'border-sage bg-sage-tint/50'
                          : 'border-border hover:border-sage-soft'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedColumns.includes(column.key)}
                        onChange={() => handleColumnToggle(column.key)}
                        className="w-4 h-4 rounded border-border text-sage focus:ring-sage"
                      />
                      <span
                        className={`text-body ${
                          selectedColumns.includes(column.key)
                            ? 'text-sage-deep font-medium'
                            : 'text-text-secondary'
                        }`}
                      >
                        {column.header}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="p-4 bg-sage-tint/30 rounded-lg">
                <div className="flex items-center justify-between text-body-sm">
                  <span className="text-text-secondary">Records to export</span>
                  <span className="font-medium text-text-primary">{data.length}</span>
                </div>
                <div className="flex items-center justify-between text-body-sm mt-1">
                  <span className="text-text-secondary">Columns selected</span>
                  <span className="font-medium text-text-primary">
                    {selectedColumns.length} of {columns.length}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {!exportSuccess && (
          <div className="p-5 border-t border-border flex gap-3">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleExport}
              disabled={selectedColumns.length === 0 || isExporting}
              icon={Download}
              className="flex-1"
            >
              {isExporting ? 'Exporting...' : 'Download'}
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

