/**
 * Skip Link Component
 * 
 * Provides a keyboard-accessible way to skip to main content
 * Recommended by WCAG for better keyboard navigation
 */

'use client'

export function SkipLink({ targetId = 'main-content', children = 'Skip to main content' }: { targetId?: string; children?: React.ReactNode }) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-sage focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2"
    >
      {children}
    </a>
  )
}

