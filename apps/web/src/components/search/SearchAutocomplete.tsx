'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { Search, X, Clock } from 'lucide-react'
import { Input } from '@/components/ui'
import { searchHistory } from '@/lib/search/history'

interface SearchAutocompleteProps<T> {
  data: T[]
  searchFields: (keyof T)[]
  onSelect: (item: T) => void
  renderItem: (item: T) => React.ReactNode
  maxResults?: number
  placeholder?: string
  showHistory?: boolean
  onQueryChange?: (query: string) => void
  className?: string
}

export function SearchAutocomplete<T extends Record<string, any>>({
  data,
  searchFields,
  onSelect,
  renderItem,
  maxResults = 5,
  placeholder = 'Search...',
  showHistory = true,
  onQueryChange,
  className = '',
}: SearchAutocompleteProps<T>) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)

  const suggestions = useMemo(() => {
    if (!query.trim()) {
      // Show history if no query
      if (showHistory) {
        return searchHistory.getAll().slice(0, maxResults).map((q) => ({
          type: 'history' as const,
          query: q,
        }))
      }
      return []
    }

    const q = query.toLowerCase().trim()
    const results = data
      .filter((item) =>
        searchFields.some((field) => {
          const value = item[field]
          if (value === null || value === undefined) return false
          return String(value).toLowerCase().includes(q)
        })
      )
      .slice(0, maxResults)

    return results.map((item) => ({ type: 'result' as const, item }))
  }, [data, query, searchFields, maxResults, showHistory])

  useEffect(() => {
    if (onQueryChange) {
      onQueryChange(query)
    }
  }, [query, onQueryChange])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (suggestion: typeof suggestions[0]) => {
    if (suggestion.type === 'result') {
      searchHistory.add(query)
      onSelect(suggestion.item)
      setQuery('')
      setShowSuggestions(false)
    } else if (suggestion.type === 'history') {
      setQuery(suggestion.query)
      setShowSuggestions(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showSuggestions || suggestions.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex((prev) => (prev < suggestions.length - 1 ? prev + 1 : prev))
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
        break
      case 'Enter':
        e.preventDefault()
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSelect(suggestions[selectedIndex])
        }
        break
      case 'Escape':
        setShowSuggestions(false)
        setSelectedIndex(-1)
        break
    }
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <Search className="h-4 w-4 text-text-disabled" />
        </div>
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setSelectedIndex(-1)
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="pl-10 pr-10"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              setShowSuggestions(false)
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-sage-tint rounded transition-colors"
            type="button"
          >
            <X className="h-4 w-4 text-text-disabled" />
          </button>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-border rounded-lg shadow-lg max-h-64 overflow-y-auto">
          {suggestions.map((suggestion, index) => {
            const isSelected = index === selectedIndex
            const isHistory = suggestion.type === 'history'

            return (
              <button
                key={index}
                onClick={() => handleSelect(suggestion)}
                className={`w-full px-4 py-2 text-left transition-colors ${
                  isSelected
                    ? 'bg-sage-tint text-sage-deep'
                    : 'hover:bg-sage-tint/50 text-text-primary'
                }`}
                type="button"
              >
                {isHistory ? (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-text-disabled" />
                    <span className="text-body">{suggestion.query}</span>
                  </div>
                ) : (
                  renderItem(suggestion.item)
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

