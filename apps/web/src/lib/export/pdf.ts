/**
 * PDF export utilities using jspdf and jspdf-autotable
 * 
 * Note: Install required libraries:
 * npm install jspdf jspdf-autotable
 */

import type { ExportColumn } from '../utils/export'

interface PDFExportOptions {
  title?: string
  orientation?: 'portrait' | 'landscape'
  showPageNumbers?: boolean
  headerText?: string
  footerText?: string
}

/**
 * Export data to PDF format
 */
export async function exportToPDF<T extends Record<string, any>>(
  data: T[],
  columns: ExportColumn[],
  filename: string,
  options: PDFExportOptions = {}
): Promise<void> {
  try {
    // Dynamic import to avoid bundle size issues if not used
    const jsPDF = (await import('jspdf')).default
    const autoTable = (await import('jspdf-autotable')).default

    const {
      title = 'Export',
      orientation = 'portrait',
      showPageNumbers = true,
      headerText,
      footerText,
    } = options

    // Create PDF document
    const doc = new jsPDF({
      orientation,
      unit: 'mm',
      format: 'a4',
    })

    // Add title
    if (title) {
      doc.setFontSize(16)
      doc.text(title, 14, 15)
      doc.setFontSize(10)
      doc.text(`Generated on ${new Date().toLocaleDateString('en-IN')}`, 14, 22)
    }

    // Prepare table data
    const tableData = data.map((row) =>
      columns.map((col) => {
        let value: any

        if (typeof col.key === 'function') {
          value = col.key(row)
        } else {
          value = row[col.key as string]
        }

        return col.formatter ? col.formatter(value, row) : value ?? ''
      })
    )

    const tableHeaders = columns.map((col) => col.header)

    // Add table
    autoTable(doc, {
      head: [tableHeaders],
      body: tableData,
      startY: title ? 28 : 15,
      styles: {
        fontSize: 9,
        cellPadding: 3,
      },
      headStyles: {
        fillColor: [74, 124, 89], // Sage color in RGB
        textColor: 255,
        fontStyle: 'bold',
      },
      alternateRowStyles: {
        fillColor: [240, 247, 244], // Sage tint
      },
      margin: { top: title ? 28 : 15, left: 14, right: 14 },
    })

    // Add page numbers
    if (showPageNumbers) {
      const pageCount = doc.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        const pageHeight = doc.internal.pageSize.height
        doc.setFontSize(8)
        doc.text(
          `Page ${i} of ${pageCount}`,
          doc.internal.pageSize.width / 2,
          pageHeight - 10,
          { align: 'center' }
        )
      }
    }

    // Add header/footer text
    if (headerText || footerText) {
      const pageCount = doc.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        if (headerText) {
          doc.setFontSize(10)
          doc.text(headerText, 14, 10)
        }
        if (footerText) {
          const pageHeight = doc.internal.pageSize.height
          doc.setFontSize(10)
          doc.text(footerText, 14, pageHeight - 10)
        }
      }
    }

    // Save file
    const timestamp = new Date().toISOString().split('T')[0]
    const fullFilename = `${filename}_${timestamp}.pdf`
    doc.save(fullFilename)
  } catch (error) {
    console.error('PDF export failed:', error)
    throw new Error(
      'PDF export requires jspdf and jspdf-autotable libraries. Install them with: npm install jspdf jspdf-autotable'
    )
  }
}

