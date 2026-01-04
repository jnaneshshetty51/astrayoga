/**
 * Search history utilities
 */

const HISTORY_KEY = 'search_history';
const MAX_HISTORY_ITEMS = 10;

export const searchHistory = {
  /**
   * Add a search query to history
   */
  add(query: string): void {
    if (!query || !query.trim()) return;

    const trimmedQuery = query.trim();
    const history = this.getAll();

    // Remove duplicates (case-insensitive)
    const filtered = history.filter((q) => q.toLowerCase() !== trimmedQuery.toLowerCase());

    // Add to beginning
    filtered.unshift(trimmedQuery);

    // Keep last N items
    const limited = filtered.slice(0, MAX_HISTORY_ITEMS);

    if (typeof window !== 'undefined') {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(limited));
    }
  },

  /**
   * Get all search history
   */
  getAll(): string[] {
    if (typeof window === 'undefined') return [];

    try {
      const stored = localStorage.getItem(HISTORY_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  /**
   * Clear all search history
   */
  clear(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(HISTORY_KEY);
    }
  },

  /**
   * Remove a specific query from history
   */
  remove(query: string): void {
    const history = this.getAll();
    const filtered = history.filter((q) => q !== query);
    
    if (typeof window !== 'undefined') {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
    }
  },
};

