'use client'

import { useState, useMemo, useCallback } from 'react';

interface SearchOptions<T> {
  data: T[];
  searchFields: (keyof T)[];
  filters?: Record<string, (item: T, filterValue: any) => boolean>;
  initialQuery?: string;
  initialFilters?: Record<string, any>;
}

export function useSearch<T extends Record<string, any>>({
  data,
  searchFields,
  filters = {},
  initialQuery = '',
  initialFilters = {},
}: SearchOptions<T>) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>(initialFilters);

  const filteredData = useMemo(() => {
    let result = data;

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((item) =>
        searchFields.some((field) => {
          const value = item[field];
          if (value === null || value === undefined) return false;
          return String(value).toLowerCase().includes(query);
        })
      );
    }

    // Apply filters
    Object.entries(activeFilters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        if (filters[key]) {
          result = result.filter((item) => filters[key](item, value));
        }
      }
    });

    return result;
  }, [data, searchQuery, activeFilters, searchFields, filters]);

  const setFilter = useCallback((key: string, value: any) => {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const clearFilters = useCallback(() => {
    setActiveFilters({});
    setSearchQuery('');
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const hasActiveFilters = useMemo(() => {
    return Object.values(activeFilters).some(
      (value) => value !== null && value !== undefined && value !== ''
    ) || searchQuery.trim() !== '';
  }, [activeFilters, searchQuery]);

  return {
    searchQuery,
    setSearchQuery,
    activeFilters,
    setFilter,
    clearFilters,
    clearSearch,
    filteredData,
    resultCount: filteredData.length,
    hasActiveFilters,
  };
}

