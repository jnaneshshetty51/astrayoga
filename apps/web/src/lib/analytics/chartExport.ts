/**
 * Chart Export Utilities
 * 
 * Utilities for exporting charts as images (PNG/SVG)
 * Uses html-to-image library for PNG export
 */

/**
 * Export a chart element to PNG
 * @param elementId - The ID of the chart container element
 * @param filename - The filename for the downloaded image (without extension)
 */
export async function exportChartToPNG(elementId: string, filename: string = 'chart'): Promise<void> {
  try {
    // Dynamic import to avoid SSR issues
    const { toPng } = await import('html-to-image')
    
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`)
    }

    const dataUrl = await toPng(element, {
      quality: 1.0,
      pixelRatio: 2, // Higher resolution
      backgroundColor: '#ffffff',
    })

    // Create download link
    const link = document.createElement('a')
    link.download = `${filename}.png`
    link.href = dataUrl
    link.click()
  } catch (error) {
    console.error('Failed to export chart to PNG:', error)
    throw error
  }
}

/**
 * Export a chart element to SVG
 * @param elementId - The ID of the chart container element
 * @param filename - The filename for the downloaded SVG (without extension)
 */
export async function exportChartToSVG(elementId: string, filename: string = 'chart'): Promise<void> {
  try {
    // Dynamic import to avoid SSR issues
    const { toSvg } = await import('html-to-image')
    
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`)
    }

    const dataUrl = await toSvg(element, {
      quality: 1.0,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
    })

    // Create download link
    const link = document.createElement('a')
    link.download = `${filename}.svg`
    link.href = dataUrl
    link.click()
  } catch (error) {
    console.error('Failed to export chart to SVG:', error)
    throw error
  }
}

/**
 * Export a chart element to JPEG
 * @param elementId - The ID of the chart container element
 * @param filename - The filename for the downloaded JPEG (without extension)
 */
export async function exportChartToJPEG(elementId: string, filename: string = 'chart'): Promise<void> {
  try {
    // Dynamic import to avoid SSR issues
    const { toJpeg } = await import('html-to-image')
    
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error(`Element with id "${elementId}" not found`)
    }

    const dataUrl = await toJpeg(element, {
      quality: 0.95,
      pixelRatio: 2,
      backgroundColor: '#ffffff',
    })

    // Create download link
    const link = document.createElement('a')
    link.download = `${filename}.jpg`
    link.href = dataUrl
    link.click()
  } catch (error) {
    console.error('Failed to export chart to JPEG:', error)
    throw error
  }
}

/**
 * Export format options
 */
export type ExportFormat = 'png' | 'svg' | 'jpeg'

/**
 * Export chart with format selection
 */
export async function exportChart(
  elementId: string,
  format: ExportFormat = 'png',
  filename: string = 'chart'
): Promise<void> {
  switch (format) {
    case 'png':
      return exportChartToPNG(elementId, filename)
    case 'svg':
      return exportChartToSVG(elementId, filename)
    case 'jpeg':
      return exportChartToJPEG(elementId, filename)
    default:
      throw new Error(`Unsupported export format: ${format}`)
  }
}

