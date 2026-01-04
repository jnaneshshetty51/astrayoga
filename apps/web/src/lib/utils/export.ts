/**
 * Export utilities for CSV and other formats
 */

export interface ExportColumn<T = any> {
  key: keyof T | ((row: T) => string | number)
  header: string
  formatter?: (value: any, row: T) => string
}

/**
 * Convert data to CSV format
 */
export function toCSV<T>(data: T[], columns: ExportColumn<T>[]): string {
  // Create header row
  const headers = columns.map((col) => `"${col.header}"`).join(',')
  
  // Create data rows
  const rows = data.map((row) => {
    return columns.map((col) => {
      let value: any
      
      if (typeof col.key === 'function') {
        value = col.key(row)
      } else {
        value = row[col.key]
      }
      
      // Apply formatter if provided
      if (col.formatter) {
        value = col.formatter(value, row)
      }
      
      // Escape quotes and wrap in quotes
      const stringValue = String(value || '').replace(/"/g, '""')
      return `"${stringValue}"`
    }).join(',')
  })
  
  return [headers, ...rows].join('\n')
}

/**
 * Download CSV file
 */
export function downloadCSV(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  URL.revokeObjectURL(url)
}

/**
 * Export data to CSV and download
 */
export function exportToCSV<T>(data: T[], columns: ExportColumn<T>[], filename: string) {
  const csv = toCSV(data, columns)
  downloadCSV(csv, filename)
}

/**
 * Format date for CSV export
 */
export function formatDateForExport(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

/**
 * Format currency for CSV export
 */
export function formatCurrencyForExport(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  return `₹${num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

