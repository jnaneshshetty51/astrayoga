// Export utility functions

export type ExportFormat = 'csv' | 'json' | 'excel' | 'pdf'

export interface ExportColumn {
  key: string
  header: string
  formatter?: (value: any) => string
}

/**
 * Convert data to CSV format
 */
export function toCSV<T extends Record<string, any>>(
  data: T[],
  columns: ExportColumn[]
): string {
  // Header row
  const headers = columns.map((col) => `"${col.header}"`).join(',')

  // Data rows
  const rows = data.map((item) => {
    return columns
      .map((col) => {
        const value = item[col.key]
        const formatted = col.formatter ? col.formatter(value) : value
        // Escape quotes and wrap in quotes
        const escaped = String(formatted ?? '').replace(/"/g, '""')
        return `"${escaped}"`
      })
      .join(',')
  })

  return [headers, ...rows].join('\n')
}

/**
 * Convert data to JSON format
 */
export function toJSON<T extends Record<string, any>>(
  data: T[],
  columns: ExportColumn[]
): string {
  const formatted = data.map((item) => {
    const obj: Record<string, any> = {}
    columns.forEach((col) => {
      const value = item[col.key]
      obj[col.header] = col.formatter ? col.formatter(value) : value
    })
    return obj
  })
  return JSON.stringify(formatted, null, 2)
}

/**
 * Download file to user's device
 */
export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Export data to file
 */
export async function exportData<T extends Record<string, any>>(
  data: T[],
  columns: ExportColumn[],
  filename: string,
  format: ExportFormat
): Promise<void> {
  if (format === 'excel') {
    const { exportToExcel } = await import('@/lib/export/excel')
    return exportToExcel(data, columns, filename)
  }

  if (format === 'pdf') {
    const { exportToPDF } = await import('@/lib/export/pdf')
    return exportToPDF(data, columns, filename)
  }

  const timestamp = new Date().toISOString().split('T')[0]
  const fullFilename = `${filename}_${timestamp}`

  if (format === 'csv') {
    const content = toCSV(data, columns)
    downloadFile(content, `${fullFilename}.csv`, 'text/csv;charset=utf-8;')
  } else {
    const content = toJSON(data, columns)
    downloadFile(content, `${fullFilename}.json`, 'application/json')
  }
}

// Common formatters
export const formatters = {
  currency: (value: number) => `₹${(value ?? 0).toLocaleString('en-IN')}`,
  date: (value: string) => {
    if (!value) return ''
    return new Date(value).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  },
  phone: (value: string) => value ? `+91 ${value}` : '',
  boolean: (value: boolean) => value ? 'Yes' : 'No',
  capitalize: (value: string) => value ? value.charAt(0).toUpperCase() + value.slice(1) : '',
}

