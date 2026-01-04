'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useCallback, useMemo, useEffect } from 'react';

/**
 * Hook to manage URL search parameters
 * Useful for persisting search/filter state in URL
 */
export function useSearchParamsState() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const params = useMemo(
    () => Object.fromEntries(searchParams.entries()),
    [searchParams]
  );

  const updateParams = useCallback(
    (updates: Record<string, string | null | undefined>) => {
      const newParams = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === undefined || value === '') {
          newParams.delete(key);
        } else {
          newParams.set(key, String(value));
        }
      });

      const newUrl = newParams.toString()
        ? `${pathname}?${newParams.toString()}`
        : pathname;

      router.push(newUrl, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  const setParam = useCallback(
    (key: string, value: string | null) => {
      updateParams({ [key]: value });
    },
    [updateParams]
  );

  const getParam = useCallback(
    (key: string): string | null => {
      return searchParams.get(key);
    },
    [searchParams]
  );

  const clearParams = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  return {
    params,
    updateParams,
    setParam,
    getParam,
    clearParams,
  };
}

/**
 * Hook to sync search state with URL parameters
 * Note: This requires useSearch to be imported separately
 */
// Example usage:
// import { useSearch } from './useSearch';
// import { useSearchParamsState } from './useSearchParams';
//
// const { getParam, setParam } = useSearchParamsState();
// const urlSearch = getParam('search') || '';
// const search = useSearch({ data, searchFields, initialQuery: urlSearch });

