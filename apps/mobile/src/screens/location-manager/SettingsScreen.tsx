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
import { MapPin, Phone, Mail, Clock } from 'lucide-react-native';
import {
  useAdminLocationSettings,
  useUpdateAdminLocationSettings,
  useLocationProfile,
} from '../../hooks/useLocation';

export function LocationSettingsScreen() {
  const insets = useSafeAreaInsets();
  const { data: settings, isLoading } = useAdminLocationSettings();
  const { mutate: updateSettings, isPending: isUpdating } = useUpdateAdminLocationSettings();

  const [formData, setFormData] = useState({
    name: settings?.name || '',
    address: settings?.address || '',
    city: settings?.city || '',
    phone: settings?.phone || '',
    email: settings?.email || '',
    isActive: settings?.isActive ?? true,
  });

  React.useEffect(() => {
    if (settings) {
      setFormData({
        name: settings.name || '',
        address: settings.address || '',
        city: settings.city || '',
        phone: settings.phone || '',
        email: settings.email || '',
        isActive: settings.isActive ?? true,
      });
    }
  }, [settings]);

  const handleSave = () => {
    updateSettings(formData, {
      onSuccess: () => {
        Alert.alert('Success', 'Location settings updated successfully');
      },
      onError: (error: any) => {
        Alert.alert('Error', error.message || 'Failed to update settings');
      },
    });
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Location Settings</Text>
          <Text style={styles.headerSubtitle}>
            Manage your location details and preferences
          </Text>
        </View>

        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <MapPin size={20} color={colors.sage[600]} />
            <Text style={styles.sectionTitle}>Basic Information</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Location Name</Text>
            <TextInput
              style={styles.input}
              value={formData.name}
              onChangeText={(text) => setFormData({ ...formData, name: text })}
              placeholder="Enter location name"
              placeholderTextColor={colors.text.disabled}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={styles.input}
              value={formData.address}
              onChangeText={(text) => setFormData({ ...formData, address: text })}
              placeholder="Enter street address"
              placeholderTextColor={colors.text.disabled}
              multiline
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>City</Text>
            <TextInput
              style={styles.input}
              value={formData.city}
              onChangeText={(text) => setFormData({ ...formData, city: text })}
              placeholder="Enter city"
              placeholderTextColor={colors.text.disabled}
            />
          </View>

          <View style={styles.formGroup}>
            <View style={styles.inputIconContainer}>
              <Phone size={18} color={colors.text.secondary} />
              <TextInput
                style={[styles.input, styles.inputWithIcon]}
                value={formData.phone}
                onChangeText={(text) => setFormData({ ...formData, phone: text })}
                placeholder="Phone number"
                placeholderTextColor={colors.text.disabled}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <View style={styles.inputIconContainer}>
              <Mail size={18} color={colors.text.secondary} />
              <TextInput
                style={[styles.input, styles.inputWithIcon]}
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                placeholder="Email address"
                placeholderTextColor={colors.text.disabled}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>
        </Card>

        <Card style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Clock size={20} color={colors.sage[600]} />
            <Text style={styles.sectionTitle}>Status</Text>
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchLabelContainer}>
              <Text style={styles.switchLabel}>Location Active</Text>
              <Text style={styles.switchDescription}>
                Enable or disable this location
              </Text>
            </View>
            <Switch
              value={formData.isActive}
              onValueChange={(value) => setFormData({ ...formData, isActive: value })}
              trackColor={{ false: colors.border.light, true: colors.sage[500] }}
              thumbColor={colors.background.secondary}
            />
          </View>
        </Card>

        <Button
          title={isUpdating ? 'Saving...' : 'Save Changes'}
          variant="primary"
          onPress={handleSave}
          disabled={isUpdating || isLoading}
          style={styles.saveButton}
        />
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
  inputIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border.light,
    paddingHorizontal: spacing.sm,
    gap: spacing.xs,
  },
  inputWithIcon: {
    flex: 1,
    borderWidth: 0,
    backgroundColor: 'transparent',
    paddingLeft: 0,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabelContainer: {
    flex: 1,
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
  saveButton: {
    marginTop: spacing.md,
  },
});

