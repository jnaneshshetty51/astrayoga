'use client'

import { Toaster, toast as hotToast } from 'react-hot-toast'
import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react'

/**
 * Toast notification system
 */
export const toast = {
  success: (message: string, options?: { duration?: number }) => {
    return hotToast.success(message, {
      duration: options?.duration || 4000,
      icon: '✅',
      style: {
        background: '#f0f7f4',
        color: '#2d5016',
        border: '1px solid #4A7C59',
      },
    })
  },

  error: (message: string, options?: { duration?: number }) => {
    return hotToast.error(message, {
      duration: options?.duration || 5000,
      icon: '❌',
      style: {
        background: '#fef2f2',
        color: '#991b1b',
        border: '1px solid #dc2626',
      },
    })
  },

  warning: (message: string, options?: { duration?: number }) => {
    return hotToast(message, {
      duration: options?.duration || 4000,
      icon: '⚠️',
      style: {
        background: '#fffbeb',
        color: '#92400e',
        border: '1px solid #f59e0b',
      },
    })
  },

  info: (message: string, options?: { duration?: number }) => {
    return hotToast(message, {
      duration: options?.duration || 4000,
      icon: 'ℹ️',
      style: {
        background: '#eff6ff',
        color: '#1e40af',
        border: '1px solid #3b82f6',
      },
    })
  },

  loading: (message: string) => {
    return hotToast.loading(message, {
      style: {
        background: '#f9fafb',
        color: '#374151',
      },
    })
  },

  promise: <T,>(
    promise: Promise<T>,
    messages: {
      loading: string
      success: string | ((data: T) => string)
      error: string | ((error: any) => string)
    }
  ) => {
    return hotToast.promise(
      promise,
      {
        loading: messages.loading,
        success: messages.success,
        error: messages.error,
      },
      {
        style: {
          minWidth: '250px',
        },
      }
    )
  },
}

/**
 * Toast Provider Component
 * Add this to your root layout
 */
export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#fff',
          color: '#1f2937',
          borderRadius: '8px',
          padding: '12px 16px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        },
        success: {
          iconTheme: {
            primary: '#4A7C59',
            secondary: '#fff',
          },
        },
        error: {
          iconTheme: {
            primary: '#dc2626',
            secondary: '#fff',
          },
        },
      }}
    />
  )
}

