import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useLocationProfile, useLocationStats, useLocationSettings, useUpdateLocationSettings as useUpdateLocationSettingsHook } from '../hooks/useLocation';
import type { LocationProfile, LocationStats, LocationSettings } from '../api/types';

interface LocationContextType {
  // Current location
  currentLocation: LocationProfile | null;
  isLoadingLocation: boolean;
  refreshLocation: () => Promise<void>;
  
  // Location stats
  stats: LocationStats | null;
  isLoadingStats: boolean;
  refreshStats: () => Promise<void>;
  
  // Location settings
  settings: LocationSettings | null;
  isLoadingSettings: boolean;
  refreshSettings: () => Promise<void>;
  
  // Location operations
  updateSettings: (newSettings: Partial<LocationSettings>) => Promise<void>;
  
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
  } = useLocationProfile(locationId);

  // Fetch location stats (LocationService fetches current user's location)
  const {
    data: statsData,
    isLoading: isLoadingStats,
    refetch: refetchStats,
  } = useLocationStats(locationId);

  // Fetch location settings (LocationService fetches current user's location)
  const {
    data: settingsData,
    isLoading: isLoadingSettings,
    refetch: refetchSettings,
  } = useLocationSettings(locationId);

  // Update settings mutation
  const updateSettingsMutation = useUpdateLocationSettingsHook();

  const currentLocation = locationData || null;
  const stats = statsData || null;
  const settings = settingsData || null;

  const refreshLocation = async () => {
    await refetchLocation();
  };

  const refreshStats = async () => {
    await refetchStats();
  };

  const refreshSettings = async () => {
    await refetchSettings();
  };

  const updateSettings = async (newSettings: Partial<LocationSettings>) => {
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

