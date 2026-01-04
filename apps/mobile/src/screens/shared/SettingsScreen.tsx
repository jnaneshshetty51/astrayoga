import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Modal,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import {
  Bell,
  Moon,
  Globe,
  Lock,
  Smartphone,
  ChevronRight,
  Trash2,
  Check,
  Fingerprint,
  ScanFace,
} from 'lucide-react-native';
import { useNotificationContext } from '../../contexts/NotificationContext';
import { useSettings, useDeleteAccount, useBiometricAuth, useBiometricAvailability } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';
import { useAuth } from '../../contexts/AuthContext';
import * as Haptics from 'expo-haptics';
import { biometricService } from '../../services/biometrics';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी (Hindi)' },
  { code: 'mr', name: 'मराठी (Marathi)' },
  { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'te', name: 'తెలుగు (Telugu)' },
] as const;

export function SettingsScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const { preferences, permissionGranted } = useNotificationContext();
  const { settings, updateSetting, isLoading } = useSettings();
  const deleteAccountMutation = useDeleteAccount();
  const { logout, user } = useAuth();

  // Biometric authentication
  const { availability, isLoading: checkingBiometric } = useBiometricAvailability();
  const { isEnabled: biometricEnabled, enable: enableBiometric, disable: disableBiometric } = useBiometricAuth();

  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteReason, setDeleteReason] = useState('');
  const [biometricToggleLoading, setBiometricToggleLoading] = useState(false);

  const handleDarkModeToggle = async (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await updateSetting('darkMode', value);
    // Also update theme preference
    await updateSetting('theme', value ? 'dark' : 'light');
  };

  const handleLanguageSelect = async (languageCode: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await updateSetting('language', languageCode as any);
    setShowLanguageModal(false);
  };

  const handleBiometricToggle = async (value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setBiometricToggleLoading(true);

    try {
      if (value) {
        // Enable biometric - authenticate first
        const result = await biometricService.authenticate({
          promptMessage: 'Enable biometric login for AstraYoga',
          cancelLabel: 'Cancel',
        });

        if (result.success && user) {
          // Store credentials for biometric login
          await enableBiometric({
            userId: user.id,
            phone: user.phone,
          });
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        } else {
          // User cancelled or failed
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
      } else {
        // Disable biometric
        await disableBiometric();
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        'Error',
        error.message || 'Failed to update biometric settings'
      );
    } finally {
      setBiometricToggleLoading(false);
    }
  };

  const getBiometricIcon = () => {
    if (!availability?.types) return Fingerprint;
    
    if (availability.types.includes(1)) { // FACIAL_RECOGNITION
      return ScanFace;
    }
    return Fingerprint;
  };

  const getBiometricName = () => {
    if (!availability) return 'Biometric';
    return availability.types.includes(1) ? 'Face ID' : 'Touch ID';
  };

  const handleDeleteAccount = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    try {
      await deleteAccountMutation.mutateAsync({
        reason: deleteReason.trim() || undefined,
      });

      Alert.alert(
        'Account Deleted',
        'Your account has been permanently deleted.',
        [
          {
            text: 'OK',
            onPress: async () => {
              await logout();
              // Navigation will be handled by auth state change
            },
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to delete account. Please try again.');
    }
  };

  const confirmDeleteAccount = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account? This action cannot be undone.\n\nAll your data, bookings, and history will be permanently removed.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setShowDeleteModal(true),
        },
      ]
    );
  };

  const currentLanguage = LANGUAGES.find((lang) => lang.code === settings.language) || LANGUAGES[0];

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Notifications Section */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Card variant="outlined" style={styles.sectionCard}>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => navigateToRootStack.toNotificationSettings()}
          >
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <Bell size={20} color={colors.sage[600]} />
              </View>
              <View style={styles.settingTextContainer}>
                <View style={styles.settingLabelRow}>
                  <Text style={styles.settingLabel}>Push Notifications</Text>
                  {!permissionGranted && (
                    <Badge label="Off" variant="warning" size="sm" />
                  )}
                  {permissionGranted && preferences.enabled && (
                    <Badge label="On" variant="success" size="sm" />
                  )}
                </View>
                <Text style={styles.settingDescription}>
                  Class reminders, bookings, and updates
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </TouchableOpacity>
        </Card>

        {/* Appearance Section */}
        <Text style={styles.sectionTitle}>Appearance</Text>
        <Card variant="outlined" style={styles.sectionCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <Moon size={20} color={colors.sage[600]} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Dark Mode</Text>
                <Text style={styles.settingDescription}>
                  Use dark theme
                </Text>
              </View>
            </View>
            <Switch
              value={settings.darkMode}
              onValueChange={handleDarkModeToggle}
              trackColor={{ false: colors.sand[300], true: colors.sage[400] }}
              thumbColor={colors.background.secondary}
              disabled={isLoading}
            />
          </View>

          <TouchableOpacity
            style={[styles.settingRow, styles.settingRowBorder]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setShowLanguageModal(true);
            }}
          >
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <Globe size={20} color={colors.sage[600]} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Language</Text>
                <Text style={styles.settingDescription}>{currentLanguage.name}</Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </TouchableOpacity>
        </Card>

        {/* Security Section */}
        <Text style={styles.sectionTitle}>Security</Text>
        <Card variant="outlined" style={styles.sectionCard}>
          {availability?.isAvailable && (
            <View style={styles.settingRow}>
              <View style={styles.settingLeft}>
                <View style={styles.settingIcon}>
                  {React.createElement(getBiometricIcon(), {
                    size: 20,
                    color: colors.sage[600],
                  })}
                </View>
                <View style={styles.settingTextContainer}>
                  <Text style={styles.settingLabel}>
                    {getBiometricName()} Login
                  </Text>
                  <Text style={styles.settingDescription}>
                    {biometricEnabled
                      ? 'Login quickly with biometric authentication'
                      : 'Enable quick login with biometric authentication'}
                  </Text>
                </View>
              </View>
              {biometricToggleLoading || checkingBiometric ? (
                <ActivityIndicator size="small" color={colors.sage[500]} />
              ) : (
                <Switch
                  value={biometricEnabled || false}
                  onValueChange={handleBiometricToggle}
                  trackColor={{
                    false: colors.border.light,
                    true: colors.sage[300],
                  }}
                  thumbColor={
                    biometricEnabled ? colors.sage[600] : colors.text.muted
                  }
                />
              )}
            </View>
          )}

          <TouchableOpacity 
            style={[styles.settingRow, availability?.isAvailable && styles.settingRowBorder]}
          >
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <Lock size={20} color={colors.sage[600]} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Change Phone Number</Text>
                <Text style={styles.settingDescription}>
                  Update your login phone number
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.settingRow, styles.settingRowBorder]}>
            <View style={styles.settingLeft}>
              <View style={styles.settingIcon}>
                <Smartphone size={20} color={colors.sage[600]} />
              </View>
              <View>
                <Text style={styles.settingLabel}>Linked Devices</Text>
                <Text style={styles.settingDescription}>
                  Manage your logged in devices
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </TouchableOpacity>
        </Card>

        {/* Danger Zone */}
        <Text style={styles.sectionTitle}>Account</Text>
        <Card variant="outlined" style={styles.sectionCard}>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={confirmDeleteAccount}
            disabled={deleteAccountMutation.isPending}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, styles.dangerIcon]}>
                <Trash2 size={20} color={colors.error.main} />
              </View>
              <View>
                <Text style={[styles.settingLabel, styles.dangerLabel]}>
                  Delete Account
                </Text>
                <Text style={styles.settingDescription}>
                  Permanently delete your account
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color={colors.error.main} />
          </TouchableOpacity>
        </Card>

        {/* Language Selection Modal */}
        <Modal
          visible={showLanguageModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowLanguageModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Select Language</Text>
                <TouchableOpacity
                  onPress={() => setShowLanguageModal(false)}
                  style={styles.modalCloseButton}
                >
                  <Text style={styles.modalCloseText}>Done</Text>
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.modalScrollView}>
                {LANGUAGES.map((language) => (
                  <TouchableOpacity
                    key={language.code}
                    style={[
                      styles.languageOption,
                      settings.language === language.code && styles.languageOptionSelected,
                    ]}
                    onPress={() => handleLanguageSelect(language.code)}
                  >
                    <Text
                      style={[
                        styles.languageOptionText,
                        settings.language === language.code && styles.languageOptionTextSelected,
                      ]}
                    >
                      {language.name}
                    </Text>
                    {settings.language === language.code && (
                      <Check size={20} color={colors.sage[600]} />
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Delete Account Confirmation Modal */}
        <Modal
          visible={showDeleteModal}
          transparent
          animationType="fade"
          onRequestClose={() => setShowDeleteModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.deleteModalContent}>
              <Text style={styles.deleteModalTitle}>Confirm Account Deletion</Text>
              <Text style={styles.deleteModalDescription}>
                This action cannot be undone. All your data will be permanently deleted.
              </Text>

              <TextInput
                style={styles.deleteReasonInput}
                placeholder="Reason for deletion (optional)"
                placeholderTextColor={colors.text.muted}
                multiline
                numberOfLines={3}
                value={deleteReason}
                onChangeText={setDeleteReason}
                textAlignVertical="top"
              />

              <View style={styles.deleteModalButtons}>
                <Button
                  title="Cancel"
                  variant="ghost"
                  size="md"
                  onPress={() => {
                    setShowDeleteModal(false);
                    setDeleteReason('');
                  }}
                  style={styles.deleteModalCancelButton}
                />
                <Button
                  title={
                    deleteAccountMutation.isPending
                      ? 'Deleting...'
                      : 'Delete Account'
                  }
                  variant="danger"
                  size="md"
                  loading={deleteAccountMutation.isPending}
                  disabled={deleteAccountMutation.isPending}
                  onPress={handleDeleteAccount}
                  style={styles.deleteModalDeleteButton}
                />
              </View>
            </View>
          </View>
        </Modal>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>AstraYoga v1.0.0</Text>
          <Text style={styles.appInfoText}>Build 2026.01.04</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text.secondary,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    marginLeft: spacing.sm,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  settingRowBorder: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.md,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.sage[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  dangerIcon: {
    backgroundColor: colors.error.light,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  settingLabel: {
    ...typography.body,
    color: colors.text.primary,
  },
  dangerLabel: {
    color: colors.error.main,
  },
  settingDescription: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: spacing['2xl'],
  },
  appInfoText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    maxHeight: '80%',
    paddingBottom: spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  modalTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  modalCloseButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
  },
  modalCloseText: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
  modalScrollView: {
    maxHeight: 400,
  },
  languageOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  languageOptionSelected: {
    backgroundColor: colors.sage[50],
  },
  languageOptionText: {
    ...typography.body,
    color: colors.text.primary,
  },
  languageOptionTextSelected: {
    color: colors.sage[700],
    fontWeight: '600',
  },
  deleteModalContent: {
    backgroundColor: colors.background.secondary,
    margin: spacing.xl,
    borderRadius: borderRadius['2xl'],
    padding: spacing.xl,
  },
  deleteModalTitle: {
    ...typography.h4,
    color: colors.error.main,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  deleteModalDescription: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  deleteReasonInput: {
    backgroundColor: colors.sand[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    minHeight: 100,
    ...typography.body,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.light,
    marginBottom: spacing.xl,
  },
  deleteModalButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  deleteModalCancelButton: {
    flex: 1,
  },
  deleteModalDeleteButton: {
    flex: 1,
  },
});
