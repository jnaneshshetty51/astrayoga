import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Service for storing and retrieving cached data for offline use
 */
class OfflineStorageService {
  private readonly CACHE_PREFIX = '@astra_yoga_cache:';
  private readonly CACHE_EXPIRY_PREFIX = '@astra_yoga_cache_expiry:';
  private readonly DEFAULT_TTL = 1000 * 60 * 60 * 24; // 24 hours

  /**
   * Store data with optional TTL (Time To Live)
   */
  async set<T>(key: string, data: T, ttl?: number): Promise<void> {
    try {
      const cacheKey = `${this.CACHE_PREFIX}${key}`;
      const expiryKey = `${this.CACHE_EXPIRY_PREFIX}${key}`;
      const expiryTime = Date.now() + (ttl || this.DEFAULT_TTL);

      await Promise.all([
        AsyncStorage.setItem(cacheKey, JSON.stringify(data)),
        AsyncStorage.setItem(expiryKey, expiryTime.toString()),
      ]);
    } catch (error) {
      console.warn('OfflineStorage.set error:', error);
      throw error;
    }
  }

  /**
   * Retrieve cached data if not expired
   */
  async get<T>(key: string): Promise<T | null> {
    try {
      const cacheKey = `${this.CACHE_PREFIX}${key}`;
      const expiryKey = `${this.CACHE_EXPIRY_PREFIX}${key}`;

      const [cachedData, expiryTimeStr] = await Promise.all([
        AsyncStorage.getItem(cacheKey),
        AsyncStorage.getItem(expiryKey),
      ]);

      if (!cachedData || !expiryTimeStr) {
        return null;
      }

      const expiryTime = parseInt(expiryTimeStr, 10);
      if (Date.now() > expiryTime) {
        // Cache expired, remove it
        await this.remove(key);
        return null;
      }

      return JSON.parse(cachedData) as T;
    } catch (error) {
      console.warn('OfflineStorage.get error:', error);
      return null;
    }
  }

  /**
   * Remove cached data
   */
  async remove(key: string): Promise<void> {
    try {
      const cacheKey = `${this.CACHE_PREFIX}${key}`;
      const expiryKey = `${this.CACHE_EXPIRY_PREFIX}${key}`;

      await Promise.all([
        AsyncStorage.removeItem(cacheKey),
        AsyncStorage.removeItem(expiryKey),
      ]);
    } catch (error) {
      console.warn('OfflineStorage.remove error:', error);
    }
  }

  /**
   * Clear all cached data
   */
  async clearAll(): Promise<void> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter(
        (key) =>
          key.startsWith(this.CACHE_PREFIX) ||
          key.startsWith(this.CACHE_EXPIRY_PREFIX)
      );

      await AsyncStorage.multiRemove(cacheKeys);
    } catch (error) {
      console.warn('OfflineStorage.clearAll error:', error);
    }
  }

  /**
   * Check if a key exists and is not expired
   */
  async has(key: string): Promise<boolean> {
    const data = await this.get(key);
    return data !== null;
  }

  /**
   * Get all cache keys
   */
  async getAllKeys(): Promise<string[]> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      return allKeys
        .filter((key) => key.startsWith(this.CACHE_PREFIX))
        .map((key) => key.replace(this.CACHE_PREFIX, ''));
    } catch (error) {
      console.warn('OfflineStorage.getAllKeys error:', error);
      return [];
    }
  }
}

export const offlineStorage = new OfflineStorageService();

