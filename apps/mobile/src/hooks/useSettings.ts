import { useState, useEffect, useCallback } from 'react';
import * as SettingsService from '../services/settings';
import { AppSettings } from '../services/settings';

/**
 * Hook to manage app settings with persistence
 */
export function useSettings() {
  const [settings, setSettings] = useState<AppSettings>(SettingsService.DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings on mount
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const loaded = await SettingsService.loadSettings();
      setSettings(loaded);
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSetting = useCallback(async <K extends keyof AppSettings>(
    key: K,
    value: AppSettings[K]
  ) => {
    try {
      await SettingsService.setSetting(key, value);
      setSettings((prev) => ({ ...prev, [key]: value }));
    } catch (error) {
      console.error('Failed to update setting:', error);
      throw error;
    }
  }, []);

  const updateSettings = useCallback(async (updates: Partial<AppSettings>) => {
    try {
      await SettingsService.saveSettings(updates);
      setSettings((prev) => ({ ...prev, ...updates }));
    } catch (error) {
      console.error('Failed to update settings:', error);
      throw error;
    }
  }, []);

  return {
    settings,
    isLoading,
    updateSetting,
    updateSettings,
    reload: loadSettings,
  };
}

