'use client'

import { forwardRef, ButtonHTMLAttributes } from 'react'
import { LucideIcon } from 'lucide-react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      icon: Icon,
      iconPosition = 'left',
      loading = false,
      disabled,
      className = '',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
      primary: 'bg-sage text-white hover:bg-sage-deep focus:ring-sage',
      secondary: 'bg-sage-tint text-sage-deep hover:bg-sage-soft focus:ring-sage',
      ghost: 'bg-transparent text-text-secondary hover:bg-sage-tint hover:text-text-primary focus:ring-sage',
      outline: 'bg-transparent border border-sage/20 text-sage-deep hover:bg-sage/5 hover:border-sage focus:ring-sage',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-body-sm rounded-button',
      md: 'px-4 py-2.5 text-body rounded-button',
      lg: 'px-6 py-3 text-body rounded-button',
    }

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : Icon && iconPosition === 'left' ? (
          <Icon className="h-4 w-4" />
        ) : null}
        {children}
        {!loading && Icon && iconPosition === 'right' ? (
          <Icon className="h-4 w-4" />
        ) : null}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button

