import * as LocalAuthentication from 'expo-local-authentication';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Storage keys
const BIOMETRIC_ENABLED_KEY = 'biometric_enabled';
const BIOMETRIC_CREDENTIALS_KEY = 'biometric_credentials';

export interface BiometricCredentials {
  userId: string;
  phone: string;
  encryptedToken?: string; // Optional: store encrypted token for auto-login
}

export interface BiometricAvailability {
  isAvailable: boolean;
  types: LocalAuthentication.AuthenticationType[];
  hasHardware: boolean;
  isEnrolled: boolean;
  error?: string;
}

class BiometricService {
  /**
   * Check if biometric authentication is available on the device
   */
  async checkAvailability(): Promise<BiometricAvailability> {
    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();

      return {
        isAvailable: hasHardware && isEnrolled,
        types: supportedTypes,
        hasHardware,
        isEnrolled,
      };
    } catch (error: any) {
      return {
        isAvailable: false,
        types: [],
        hasHardware: false,
        isEnrolled: false,
        error: error.message,
      };
    }
  }

  /**
   * Get the biometric type name (Face ID, Touch ID, Fingerprint, etc.)
   */
  getBiometricTypeName(types: LocalAuthentication.AuthenticationType[]): string {
    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      return 'Face ID';
    }
    if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
      return Platform.OS === 'ios' ? 'Touch ID' : 'Fingerprint';
    }
    if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
      return 'Iris';
    }
    return 'Biometric';
  }

  /**
   * Check if biometric authentication is enabled for the user
   */
  async isBiometricEnabled(): Promise<boolean> {
    try {
      const enabled = await SecureStore.getItemAsync(BIOMETRIC_ENABLED_KEY);
      return enabled === 'true';
    } catch {
      return false;
    }
  }

  /**
   * Enable biometric authentication
   */
  async enableBiometric(credentials: BiometricCredentials): Promise<void> {
    try {
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, 'true');
      await SecureStore.setItemAsync(
        BIOMETRIC_CREDENTIALS_KEY,
        JSON.stringify(credentials)
      );
    } catch (error) {
      console.error('Error enabling biometric:', error);
      throw new Error('Failed to enable biometric authentication');
    }
  }

  /**
   * Disable biometric authentication
   */
  async disableBiometric(): Promise<void> {
    try {
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, 'false');
      await SecureStore.deleteItemAsync(BIOMETRIC_CREDENTIALS_KEY);
    } catch (error) {
      console.error('Error disabling biometric:', error);
      throw new Error('Failed to disable biometric authentication');
    }
  }

  /**
   * Get stored biometric credentials
   */
  async getStoredCredentials(): Promise<BiometricCredentials | null> {
    try {
      const credentialsJson = await SecureStore.getItemAsync(BIOMETRIC_CREDENTIALS_KEY);
      if (!credentialsJson) {
        return null;
      }
      return JSON.parse(credentialsJson) as BiometricCredentials;
    } catch {
      return null;
    }
  }

  /**
   * Authenticate using biometrics
   */
  async authenticate(options?: {
    promptMessage?: string;
    cancelLabel?: string;
    disableDeviceFallback?: boolean;
  }): Promise<LocalAuthentication.LocalAuthenticationResult> {
    const defaultOptions: LocalAuthentication.LocalAuthenticationOptions = {
      promptMessage: options?.promptMessage || 'Authenticate to continue',
      cancelLabel: options?.cancelLabel || 'Cancel',
      disableDeviceFallback: options?.disableDeviceFallback ?? false,
      fallbackLabel: 'Use Passcode',
    };

    try {
      return await LocalAuthentication.authenticateAsync(defaultOptions);
    } catch (error) {
      console.error('Biometric authentication error:', error);
      throw new Error('Biometric authentication failed');
    }
  }

  /**
   * Authenticate and retrieve stored credentials
   * This is the main method for biometric login
   */
  async authenticateAndGetCredentials(options?: {
    promptMessage?: string;
    cancelLabel?: string;
  }): Promise<BiometricCredentials | null> {
    // First check if biometric is enabled
    const isEnabled = await this.isBiometricEnabled();
    if (!isEnabled) {
      return null;
    }

    // Authenticate with biometrics
    const result = await this.authenticate({
      promptMessage: options?.promptMessage || 'Use biometric to login',
      cancelLabel: options?.cancelLabel || 'Cancel',
    });

    if (!result.success) {
      return null;
    }

    // Get stored credentials
    return await this.getStoredCredentials();
  }

  /**
   * Check if device supports biometric authentication
   */
  async isSupported(): Promise<boolean> {
    const availability = await this.checkAvailability();
    return availability.isAvailable;
  }
}

// Export singleton instance
export const biometricService = new BiometricService();
export default biometricService;

