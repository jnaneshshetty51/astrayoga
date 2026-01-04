import { QueryClient } from '@tanstack/react-query';
import { offlineStorage } from './OfflineStorage';

/**
 * Cache key prefix for React Query persistence
 */
const REACT_QUERY_CACHE_PREFIX = 'react_query_cache:';

/**
 * Persist React Query cache to offline storage
 */
export async function persistQueryCache(queryClient: QueryClient): Promise<void> {
  try {
    const queryCache = queryClient.getQueryCache();
    const queries = queryCache.getAll();

    // Store each query's data
    for (const query of queries) {
      const cacheKey = `${REACT_QUERY_CACHE_PREFIX}${JSON.stringify(query.queryKey)}`;
      const queryData = {
        data: query.state.data,
        dataUpdatedAt: query.state.dataUpdatedAt,
        status: query.state.status,
      };
      await offlineStorage.set(cacheKey, queryData, 1000 * 60 * 60 * 24); // 24 hours
    }
  } catch (error) {
    console.warn('Failed to persist query cache:', error);
  }
}

/**
 * Restore React Query cache from offline storage
 */
export async function restoreQueryCache(queryClient: QueryClient): Promise<void> {
  try {
    const allKeys = await offlineStorage.getAllKeys();
    const cacheKeys = allKeys.filter((key) => key.startsWith(REACT_QUERY_CACHE_PREFIX));

    for (const key of cacheKeys) {
      const cachedData = await offlineStorage.get<any>(key);
      if (cachedData) {
        const queryKey = JSON.parse(key.replace(REACT_QUERY_CACHE_PREFIX, ''));
        queryClient.setQueryData(queryKey, cachedData.data);
      }
    }
  } catch (error) {
    console.warn('Failed to restore query cache:', error);
  }
}

