'use client'

import { useState, useRef, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  showClearButton?: boolean
  onFocus?: () => void
  onBlur?: () => void
  className?: string
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  showClearButton = true,
  onFocus,
  onBlur,
  className = '',
}: SearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClear = () => {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className={`relative ${className}`}>
      <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
        <Search className="h-4 w-4 text-text-disabled" />
      </div>
      <Input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        placeholder={placeholder}
        className="pl-10 pr-10"
      />
      {showClearButton && value && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-sage-tint rounded transition-colors"
          type="button"
        >
          <X className="h-4 w-4 text-text-disabled" />
        </button>
      )}
    </div>
  )
}

