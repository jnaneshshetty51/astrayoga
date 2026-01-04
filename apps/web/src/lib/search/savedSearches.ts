/**
 * Saved searches utilities
 */

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: Record<string, any>;
  createdAt: string;
  dataType?: string; // e.g., 'classes', 'clients', 'bookings'
}

const SAVED_SEARCHES_KEY = 'saved_searches';

export const savedSearches = {
  /**
   * Save a search configuration
   */
  save(
    name: string,
    query: string,
    filters: Record<string, any> = {},
    dataType?: string
  ): string {
    const searches = this.getAll();
    const newSearch: SavedSearch = {
      id: Date.now().toString(),
      name,
      query,
      filters,
      dataType,
      createdAt: new Date().toISOString(),
    };

    searches.push(newSearch);

    if (typeof window !== 'undefined') {
      localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches));
    }

    return newSearch.id;
  },

  /**
   * Get all saved searches
   */
  getAll(): SavedSearch[] {
    if (typeof window === 'undefined') return [];

    try {
      const stored = localStorage.getItem(SAVED_SEARCHES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  },

  /**
   * Get saved searches by data type
   */
  getByType(dataType: string): SavedSearch[] {
    return this.getAll().filter((s) => s.dataType === dataType);
  },

  /**
   * Get a specific saved search
   */
  get(id: string): SavedSearch | null {
    return this.getAll().find((s) => s.id === id) || null;
  },

  /**
   * Update a saved search
   */
  update(id: string, updates: Partial<Omit<SavedSearch, 'id' | 'createdAt'>>): boolean {
    const searches = this.getAll();
    const index = searches.findIndex((s) => s.id === id);

    if (index === -1) return false;

    searches[index] = { ...searches[index], ...updates };

    if (typeof window !== 'undefined') {
      localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches));
    }

    return true;
  },

  /**
   * Delete a saved search
   */
  delete(id: string): boolean {
    const searches = this.getAll().filter((s) => s.id !== id);

    if (typeof window !== 'undefined') {
      localStorage.setItem(SAVED_SEARCHES_KEY, JSON.stringify(searches));
    }

    return true;
  },

  /**
   * Clear all saved searches
   */
  clear(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(SAVED_SEARCHES_KEY);
    }
  },
};

