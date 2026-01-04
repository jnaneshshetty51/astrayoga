import type { Metadata } from 'next'
import './globals.css'
import { AuthContextProvider } from '@/contexts/AuthContext'
import { QueryProvider } from '@/lib/react-query/query-client'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ToastProvider } from '@/lib/toast'

export const metadata: Metadata = {
  title: 'AstraYoga - Studio Management',
  description: 'Yoga studio management platform for instructors and owners',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
          <QueryProvider>
            <AuthContextProvider>
              {children}
              <ToastProvider />
            </AuthContextProvider>
          </QueryProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
