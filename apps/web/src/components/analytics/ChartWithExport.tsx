'use client'

import { useState, useRef } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui'
import { exportChart, type ExportFormat } from '@/lib/analytics/chartExport'
import { toast } from '@/lib/toast'

interface ChartWithExportProps {
  chartId: string
  chartTitle?: string
  filename?: string
  children: React.ReactNode
  className?: string
}

/**
 * Wrapper component that adds export functionality to any chart
 */
export function ChartWithExport({
  chartId,
  chartTitle,
  filename,
  children,
  className,
}: ChartWithExportProps) {
  const [exporting, setExporting] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleExport = async (format: ExportFormat = 'png') => {
    if (!containerRef.current) return

    setExporting(true)
    try {
      const exportFilename = filename || chartTitle || 'chart'
      await exportChart(chartId, format, exportFilename)
      toast.success(`Chart exported as ${format.toUpperCase()}`)
    } catch (error) {
      console.error('Export failed:', error)
      toast.error('Failed to export chart. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div ref={containerRef} className={className}>
      {chartTitle && (
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-h3 text-text-primary">{chartTitle}</h3>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              icon={exporting ? Loader2 : Download}
              onClick={() => handleExport('png')}
              disabled={exporting}
              className={exporting ? 'animate-spin' : ''}
            >
              {exporting ? 'Exporting...' : 'PNG'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              icon={Download}
              onClick={() => handleExport('svg')}
              disabled={exporting}
            >
              SVG
            </Button>
          </div>
        </div>
      )}
      <div id={chartId}>{children}</div>
    </div>
  )
}

