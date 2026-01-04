/**
 * Excel export utilities using xlsx library
 * 
 * Note: Install xlsx library:
 * npm install xlsx
 */

import type { ExportColumn } from '../utils/export'

interface ExcelExportOptions {
  sheetName?: string
  autoWidth?: boolean
  styleHeaders?: boolean
}

/**
 * Export data to Excel format (xlsx)
 */
export async function exportToExcel<T extends Record<string, any>>(
  data: T[],
  columns: ExportColumn[],
  filename: string,
  options: ExcelExportOptions = {}
): Promise<void> {
  try {
    // Dynamic import to avoid bundle size issues if not used
    const XLSX = await import('xlsx')

    const {
      sheetName = 'Sheet1',
      autoWidth = true,
      styleHeaders = true,
    } = options

    // Prepare worksheet data
    const worksheetData: any[][] = []

    // Headers
    const headers = columns.map((col) => col.header)
    worksheetData.push(headers)

    // Data rows
    data.forEach((row) => {
      const rowData = columns.map((col) => {
        let value: any

        if (typeof col.key === 'function') {
          value = col.key(row)
        } else {
          value = row[col.key as string]
        }

        return col.formatter ? col.formatter(value, row) : value
      })
      worksheetData.push(rowData)
    })

    // Create workbook and worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData)
    const workbook = XLSX.utils.book_new()

    // Auto-width columns
    if (autoWidth) {
      const colWidths = columns.map(() => ({ wch: 15 }))
      worksheet['!cols'] = colWidths
    }

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName)

    // Generate filename
    const timestamp = new Date().toISOString().split('T')[0]
    const fullFilename = `${filename}_${timestamp}.xlsx`

    // Write file
    XLSX.writeFile(workbook, fullFilename)
  } catch (error) {
    console.error('Excel export failed:', error)
    throw new Error(
      'Excel export requires xlsx library. Install it with: npm install xlsx'
    )
  }
}

/**
 * Export multiple sheets to Excel
 */
export async function exportMultipleSheets(
  sheets: Array<{
    name: string
    data: Record<string, any>[]
    columns: ExportColumn[]
  }>,
  filename: string
): Promise<void> {
  try {
    const XLSX = await import('xlsx')
    const workbook = XLSX.utils.book_new()

    sheets.forEach((sheet) => {
      const worksheetData: any[][] = []

      // Headers
      const headers = sheet.columns.map((col) => col.header)
      worksheetData.push(headers)

      // Data rows
      sheet.data.forEach((row) => {
        const rowData = sheet.columns.map((col) => {
          let value: any

          if (typeof col.key === 'function') {
            value = col.key(row)
          } else {
            value = row[col.key as string]
          }

          return col.formatter ? col.formatter(value, row) : value
        })
        worksheetData.push(rowData)
      })

      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData)

      // Auto-width
      const colWidths = sheet.columns.map(() => ({ wch: 15 }))
      worksheet['!cols'] = colWidths

      XLSX.utils.book_append_sheet(workbook, worksheet, sheet.name)
    })

    const timestamp = new Date().toISOString().split('T')[0]
    const fullFilename = `${filename}_${timestamp}.xlsx`
    XLSX.writeFile(workbook, fullFilename)
  } catch (error) {
    console.error('Excel export failed:', error)
    throw new Error(
      'Excel export requires xlsx library. Install it with: npm install xlsx'
    )
  }
}

