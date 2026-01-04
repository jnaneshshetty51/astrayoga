import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button } from '../../components/ui';
import {
  ChevronLeft,
  Bell,
  BellOff,
  Clock,
  Calendar,
  CreditCard,
  Gift,
  Volume2,
  Vibrate,
  ExternalLink,
} from 'lucide-react-native';
import { useNotificationContext } from '../../contexts/NotificationContext';
import * as Haptics from 'expo-haptics';

const REMINDER_OPTIONS = [
  { label: '15 minutes', value: 15 },
  { label: '30 minutes', value: 30 },
  { label: '1 hour', value: 60 },
  { label: '2 hours', value: 120 },
  { label: '1 day', value: 1440 },
];

export function NotificationSettingsScreen() {
  const navigation = useNavigation();
  const {
    permissionGranted,
    preferences,
    updatePreferences,
    requestPermission,
    pushToken,
  } = useNotificationContext();

  const [showReminderPicker, setShowReminderPicker] = useState(false);

  const handleToggle = async (key: keyof typeof preferences, value: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await updatePreferences({ [key]: value });
  };

  const handleEnableNotifications = async () => {
    if (!permissionGranted) {
      const granted = await requestPermission();
      if (!granted) {
        Alert.alert(
          'Permission Required',
          'Please enable notifications in your device settings to receive class reminders and updates.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Open Settings',
              onPress: () => {
                if (Platform.OS === 'ios') {
                  Linking.openURL('app-settings:');
                } else {
                  Linking.openSettings();
                }
              },
            },
          ]
        );
      }
    }
    await updatePreferences({ enabled: true });
  };

  const handleSelectReminderTime = async (minutes: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await updatePreferences({ classReminderMinutes: minutes });
    setShowReminderPicker(false);
  };

  const getReminderLabel = (minutes: number): string => {
    const option = REMINDER_OPTIONS.find((o) => o.value === minutes);
    return option?.label || `${minutes} minutes`;
  };

  const renderToggleRow = (
    icon: React.ReactNode,
    title: string,
    description: string,
    key: keyof typeof preferences,
    disabled?: boolean
  ) => (
    <View style={[styles.settingRow, disabled && styles.disabledRow]}>
      <View style={styles.settingIcon}>{icon}</View>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, disabled && styles.disabledText]}>{title}</Text>
        <Text style={[styles.settingDescription, disabled && styles.disabledText]}>
          {description}
        </Text>
      </View>
      <Switch
        value={preferences[key] as boolean}
        onValueChange={(value) => handleToggle(key, value)}
        disabled={disabled || !preferences.enabled}
        trackColor={{ false: colors.sand[300], true: colors.sage[300] }}
        thumbColor={preferences[key] ? colors.sage[500] : colors.sand[100]}
        ios_backgroundColor={colors.sand[300]}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Permission Status */}
        {!permissionGranted && (
          <Card variant="elevated" style={styles.permissionCard}>
            <View style={styles.permissionContent}>
              <View style={styles.permissionIcon}>
                <BellOff size={32} color={colors.warning.main} />
              </View>
              <Text style={styles.permissionTitle}>Notifications Disabled</Text>
              <Text style={styles.permissionDescription}>
                Enable notifications to receive class reminders, booking updates, and more.
              </Text>
              <Button
                title="Enable Notifications"
                variant="primary"
                size="md"
                onPress={handleEnableNotifications}
              />
            </View>
          </Card>
        )}

        {/* Master Toggle */}
        <Card variant="outlined" style={styles.card}>
          <View style={styles.settingRow}>
            <View style={[styles.settingIcon, styles.primaryIcon]}>
              <Bell size={20} color={colors.sage[600]} />
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Push Notifications</Text>
              <Text style={styles.settingDescription}>
                Receive notifications on this device
              </Text>
            </View>
            <Switch
              value={preferences.enabled}
              onValueChange={(value) => {
                if (value && !permissionGranted) {
                  handleEnableNotifications();
                } else {
                  handleToggle('enabled', value);
                }
              }}
              trackColor={{ false: colors.sand[300], true: colors.sage[300] }}
              thumbColor={preferences.enabled ? colors.sage[500] : colors.sand[100]}
              ios_backgroundColor={colors.sand[300]}
            />
          </View>
        </Card>

        {/* Notification Types */}
        <Text style={styles.sectionTitle}>Notification Types</Text>
        <Card variant="outlined" style={styles.card}>
          {renderToggleRow(
            <Calendar size={20} color={colors.sage[600]} />,
            'Class Reminders',
            'Get reminded before your classes start',
            'classReminders'
          )}

          {/* Reminder Time Selector */}
          {preferences.classReminders && preferences.enabled && (
            <TouchableOpacity
              style={styles.reminderTimeRow}
              onPress={() => setShowReminderPicker(!showReminderPicker)}
            >
              <View style={styles.reminderTimeContent}>
                <Clock size={16} color={colors.text.muted} />
                <Text style={styles.reminderTimeLabel}>Remind me</Text>
              </View>
              <View style={styles.reminderTimeValue}>
                <Text style={styles.reminderTimeText}>
                  {getReminderLabel(preferences.classReminderMinutes)} before
                </Text>
              </View>
            </TouchableOpacity>
          )}

          {/* Reminder Time Options */}
          {showReminderPicker && (
            <View style={styles.reminderOptions}>
              {REMINDER_OPTIONS.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.reminderOption,
                    preferences.classReminderMinutes === option.value &&
                      styles.reminderOptionActive,
                  ]}
                  onPress={() => handleSelectReminderTime(option.value)}
                >
                  <Text
                    style={[
                      styles.reminderOptionText,
                      preferences.classReminderMinutes === option.value &&
                        styles.reminderOptionTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          <View style={styles.divider} />

          {renderToggleRow(
            <Calendar size={20} color={colors.info.main} />,
            'Booking Updates',
            'Confirmations, cancellations, and waitlist updates',
            'bookingUpdates'
          )}

          <View style={styles.divider} />

          {renderToggleRow(
            <CreditCard size={20} color={colors.success.main} />,
            'Payment Alerts',
            'Payment confirmations and membership reminders',
            'paymentAlerts'
          )}

          <View style={styles.divider} />

          {renderToggleRow(
            <Gift size={20} color={colors.terracotta[500]} />,
            'Promotions & Offers',
            'Special discounts and new class announcements',
            'promotions'
          )}
        </Card>

        {/* Sound & Vibration */}
        <Text style={styles.sectionTitle}>Sound & Vibration</Text>
        <Card variant="outlined" style={styles.card}>
          {renderToggleRow(
            <Volume2 size={20} color={colors.text.muted} />,
            'Sound',
            'Play sound for notifications',
            'sound'
          )}

          <View style={styles.divider} />

          {renderToggleRow(
            <Vibrate size={20} color={colors.text.muted} />,
            'Vibration',
            'Vibrate for notifications',
            'vibration'
          )}
        </Card>

        {/* Device Settings Link */}
        <TouchableOpacity
          style={styles.deviceSettingsRow}
          onPress={() => {
            if (Platform.OS === 'ios') {
              Linking.openURL('app-settings:');
            } else {
              Linking.openSettings();
            }
          }}
        >
          <Text style={styles.deviceSettingsText}>Open Device Settings</Text>
          <ExternalLink size={18} color={colors.sage[600]} />
        </TouchableOpacity>

        {/* Debug Info (DEV only) */}
        {__DEV__ && pushToken && (
          <Card variant="outlined" style={styles.debugCard}>
            <Text style={styles.debugTitle}>Push Token (Debug)</Text>
            <Text style={styles.debugToken} selectable>
              {pushToken}
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    ...typography.h4,
    color: colors.text.primary,
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  permissionCard: {
    marginBottom: spacing.lg,
    backgroundColor: colors.warning.light,
  },
  permissionContent: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  permissionIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.warning.main + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  permissionTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  permissionDescription: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  card: {
    marginBottom: spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  sectionTitle: {
    ...typography.labelSm,
    color: colors.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  disabledRow: {
    opacity: 0.5,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.sand[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  primaryIcon: {
    backgroundColor: colors.sage[50],
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  settingDescription: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  disabledText: {
    color: colors.text.disabled,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border.light,
    marginLeft: 64 + spacing.lg,
  },
  reminderTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginLeft: 64,
    backgroundColor: colors.sand[50],
    borderRadius: borderRadius.md,
    marginRight: spacing.lg,
    marginBottom: spacing.sm,
  },
  reminderTimeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  reminderTimeLabel: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  reminderTimeValue: {
    backgroundColor: colors.sage[100],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  reminderTimeText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '500',
  },
  reminderOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    marginLeft: 64,
  },
  reminderOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.sand[100],
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  reminderOptionActive: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  reminderOptionText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontWeight: '500',
  },
  reminderOptionTextActive: {
    color: colors.text.inverse,
  },
  deviceSettingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  deviceSettingsText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  debugCard: {
    marginTop: spacing.xl,
    backgroundColor: colors.sand[50],
  },
  debugTitle: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  debugToken: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
  },
});

export default NotificationSettingsScreen;

