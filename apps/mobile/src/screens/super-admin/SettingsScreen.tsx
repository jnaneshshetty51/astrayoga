import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Switch,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { Settings as SettingsIcon, Shield, Users, DollarSign } from 'lucide-react-native';
import { usePlatformSettings, useUpdatePlatformSettings } from '../../hooks/useSuperAdmin';

export function SuperAdminSettingsScreen() {
  const insets = useSafeAreaInsets();
  const { data: settings, isLoading } = usePlatformSettings();
  const { mutate: updateSettings, isPending: isUpdating } = useUpdatePlatformSettings();

  const [formData, setFormData] = useState({
    maintenanceMode: settings?.maintenanceMode ?? false,
    signupEnabled: settings?.signupEnabled ?? true,
    baseCommission: settings?.baseCommission?.toString() || '5.0',
    supportEmail: settings?.supportEmail || '',
  });

  React.useEffect(() => {
    if (settings) {
      setFormData({
        maintenanceMode: settings.maintenanceMode ?? false,
        signupEnabled: settings.signupEnabled ?? true,
        baseCommission: settings.baseCommission?.toString() || '5.0',
        supportEmail: settings.supportEmail || '',
      });
    }
  }, [settings]);

  const handleSave = () => {
    updateSettings(
      {
        maintenanceMode: formData.maintenanceMode,
        signupEnabled: formData.signupEnabled,
        baseCommission: parseFloat(formData.baseCommission),
        supportEmail: formData.supportEmail || undefined,
      },
      {
        onSuccess: () => {
          Alert.alert('Success', 'Platform settings updated successfully');
        },
        onError: (error: any) => {
          Alert.alert('Error', error.message || 'Failed to update settings');
        },
      }
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Platform Settings</Text>
          <Text style={styles.headerSubtitle}>
            Manage global platform configuration
          </Text>
        </View>

        {/* System Settings */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Shield size={20} color={colors.sage[600]} />
            <Text style={styles.sectionTitle}>System</Text>
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchLabelContainer}>
              <Text style={styles.switchLabel}>Maintenance Mode</Text>
              <Text style={styles.switchDescription}>
                Enable to put platform in maintenance mode
              </Text>
            </View>
            <Switch
              value={formData.maintenanceMode}
              onValueChange={(value) => setFormData({ ...formData, maintenanceMode: value })}
              trackColor={{ false: colors.border.light, true: colors.sage[500] }}
              thumbColor={colors.background.secondary}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchLabelContainer}>
              <Text style={styles.switchLabel}>Signup Enabled</Text>
              <Text style={styles.switchDescription}>
                Allow new organization signups
              </Text>
            </View>
            <Switch
              value={formData.signupEnabled}
              onValueChange={(value) => setFormData({ ...formData, signupEnabled: value })}
              trackColor={{ false: colors.border.light, true: colors.sage[500] }}
              thumbColor={colors.background.secondary}
            />
          </View>
        </Card>

        {/* Business Settings */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <DollarSign size={20} color={colors.sage[600]} />
            <Text style={styles.sectionTitle}>Business</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Base Commission (%)</Text>
            <TextInput
              style={styles.input}
              value={formData.baseCommission}
              onChangeText={(text) => setFormData({ ...formData, baseCommission: text })}
              placeholder="5.0"
              placeholderTextColor={colors.text.disabled}
              keyboardType="decimal-pad"
            />
          </View>
        </Card>

        {/* Contact Settings */}
        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Users size={20} color={colors.sage[600]} />
            <Text style={styles.sectionTitle}>Contact</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Support Email</Text>
            <TextInput
              style={styles.input}
              value={formData.supportEmail}
              onChangeText={(text) => setFormData({ ...formData, supportEmail: text })}
              placeholder="support@astrayoga.com"
              placeholderTextColor={colors.text.disabled}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </Card>

        <Button
          variant="primary"
          onPress={handleSave}
          disabled={isUpdating || isLoading}
          style={styles.saveButton}
        >
          {isUpdating ? 'Saving...' : 'Save Changes'}
        </Button>
      </ScrollView>
    </View>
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
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.body,
    color: colors.text.secondary,
  },
  sectionCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  sectionTitle: {
    ...typography.h3,
    color: colors.text.primary,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  switchLabelContainer: {
    flex: 1,
    marginRight: spacing.md,
  },
  switchLabel: {
    ...typography.body,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
    fontWeight: '600',
  },
  switchDescription: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  formGroup: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  input: {
    ...typography.body,
    color: colors.text.primary,
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
    minHeight: 44,
  },
  saveButton: {
    marginTop: spacing.md,
  },
});

