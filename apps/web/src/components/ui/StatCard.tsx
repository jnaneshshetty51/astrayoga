'use client'

import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  trend?: {
    value: number
    label: string
  }
  accent?: boolean
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  accent = false,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-card shadow-card p-5 transition-shadow duration-200 hover:shadow-card-hover">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-body-sm text-text-secondary">{title}</p>
          <p
            className={`text-2xl font-semibold mt-1 ${
              accent ? 'text-terracotta' : 'text-text-primary'
            }`}
          >
            {value}
          </p>
          {subtitle && (
            <p className="text-body-sm text-text-secondary mt-1">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span
                className={`text-body-sm font-medium ${
                  trend.value >= 0 ? 'text-sage-deep' : 'text-status-error'
                }`}
              >
                {trend.value >= 0 ? '+' : ''}
                {trend.value}%
              </span>
              <span className="text-body-sm text-text-secondary">
                {trend.label}
              </span>
            </div>
          )}
        </div>
        {Icon && (
          <div className="p-2.5 bg-sage-tint rounded-lg">
            <Icon className="h-5 w-5 text-sage-deep" />
          </div>
        )}
      </div>
    </div>
  )
}

