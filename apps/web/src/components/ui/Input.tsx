'use client'

import { forwardRef, InputHTMLAttributes } from 'react'
import { LucideIcon } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: LucideIcon
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon: Icon, className = '', ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-body-sm font-medium text-text-primary mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Icon className="h-5 w-5 text-text-disabled" />
            </div>
          )}
          <input
            ref={ref}
            className={`w-full px-4 py-3 bg-white border rounded-input text-body text-text-primary placeholder:text-text-disabled transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage ${
              Icon ? 'pl-11' : ''
            } ${
              error
                ? 'border-status-error focus:ring-status-error focus:border-status-error'
                : 'border-border'
            } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-body-sm text-status-error">{error}</p>
        )}
        {hint && !error && (
          <p className="mt-1.5 text-body-sm text-text-secondary">{hint}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input

