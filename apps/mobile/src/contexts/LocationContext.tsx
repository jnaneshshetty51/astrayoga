import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import {
  AdminLocationStats,
  AdminLocationSettings as LocationSettingsType,
} from '../api/services/location';
import type { LocationProfile } from '../api/types';

import { useLocationProfile, useAdminLocationStats, useAdminLocationSettings, useUpdateAdminLocationSettings as useUpdateLocationSettingsHook } from '../hooks/useLocation';

interface LocationContextType {
  // Current location
  currentLocation: LocationSettingsType | null;
  isLoadingLocation: boolean;
  refreshLocation: () => Promise<void>;

  // Location stats
  stats: AdminLocationStats | null;
  isLoadingStats: boolean;
  refreshStats: () => Promise<void>;

  // Location settings
  settings: LocationSettingsType | null;
  isLoadingSettings: boolean;
  refreshSettings: () => Promise<void>;

  // Location operations
  updateSettings: (newSettings: Partial<LocationSettingsType>) => Promise<void>;

  // Location metadata
  locationId: string | null;
  isLocationActive: boolean;

  // Actions
  clearLocation: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

interface LocationProviderProps {
  children: ReactNode;
  locationId?: string; // Optional override, defaults to user's locationId
}

export function LocationProvider({ children, locationId: overrideLocationId }: LocationProviderProps) {
  const { user } = useAuth();

  // Determine location ID - use override, then user's locationId, or null
  const locationId = overrideLocationId || user?.locationId || null;

  // Determine if user is a location manager
  const isLocationManager = user?.role === 'LOCATION_MANAGER';
  const shouldFetch = isLocationManager && !!locationId;

  // Fetch location profile (LocationService fetches current user's location)
  const {
    data: locationData,
    isLoading: isLoadingLocation,
    refetch: refetchLocation,
  } = useLocationProfile(locationId || undefined);

  // Fetch location stats (LocationService fetches current user's location)
  const {
    data: statsData,
    isLoading: isLoadingStats,
    refetch: refreshStatsFn,
  } = useAdminLocationStats(locationId || undefined);

  // Fetch location settings (LocationService fetches current user's location)
  const {
    data: settingsData,
    isLoading: isLoadingSettings,
    refetch: refreshSettingsFn,
  } = useAdminLocationSettings(locationId || undefined);

  // Update settings mutation
  const updateSettingsMutation = useUpdateLocationSettingsHook();

  const currentLocation = locationData || null;
  const stats = statsData || null;
  const settings = settingsData || null;

  const refreshLocation = async () => {
    await refetchLocation();
  };

  const refreshStats = async () => {
    await refreshStatsFn();
  };

  const refreshSettings = async () => {
    await refreshSettingsFn();
  };

  const updateSettings = async (newSettings: Partial<LocationSettingsType>) => {
    await updateSettingsMutation.mutateAsync(newSettings);
    await refreshSettings();
  };

  const clearLocation = () => {
    // Location ID is derived from user, so clearing doesn't change it
    // This is mainly for cleanup if needed
  };

  const value: LocationContextType = {
    currentLocation,
    isLoadingLocation,
    refreshLocation,
    stats,
    isLoadingStats,
    refreshStats,
    settings,
    isLoadingSettings,
    refreshSettings,
    updateSettings,
    locationId,
    isLocationActive: currentLocation?.isActive || false,
    clearLocation,
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}

