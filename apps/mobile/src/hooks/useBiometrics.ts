import { useState, useEffect } from 'react';
import { biometricService, BiometricAvailability, BiometricCredentials } from '../services/biometrics';

/**
 * Hook to check biometric availability
 */
export function useBiometricAvailability() {
  const [availability, setAvailability] = useState<BiometricAvailability | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAvailability();
  }, []);

  const checkAvailability = async () => {
    setIsLoading(true);
    const result = await biometricService.checkAvailability();
    setAvailability(result);
    setIsLoading(false);
  };

  return {
    availability,
    isLoading,
    refetch: checkAvailability,
  };
}

/**
 * Hook to manage biometric authentication state
 */
export function useBiometricAuth() {
  const [isEnabled, setIsEnabled] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkEnabled();
  }, []);

  const checkEnabled = async () => {
    setIsLoading(true);
    const enabled = await biometricService.isBiometricEnabled();
    setIsEnabled(enabled);
    setIsLoading(false);
  };

  const enable = async (credentials: BiometricCredentials) => {
    await biometricService.enableBiometric(credentials);
    setIsEnabled(true);
  };

  const disable = async () => {
    await biometricService.disableBiometric();
    setIsEnabled(false);
  };

  const authenticate = async (options?: {
    promptMessage?: string;
    cancelLabel?: string;
  }) => {
    return await biometricService.authenticateAndGetCredentials(options);
  };

  return {
    isEnabled,
    isLoading,
    enable,
    disable,
    authenticate,
    refetch: checkEnabled,
  };
}

