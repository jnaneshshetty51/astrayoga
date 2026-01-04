import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Button } from '../../components/ui';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { X, Calendar, Clock } from 'lucide-react-native';
import { DateRangePicker } from '../../components/ui/DateRangePicker';

interface RescheduleClassModalProps {
  visible: boolean;
  onClose: () => void;
  className: string;
  currentDate: string;
  currentTime: string;
  onConfirm: (newDate: string, newTime: string) => Promise<void>;
}

export function RescheduleClassModal({
  visible,
  onClose,
  className,
  currentDate,
  currentTime,
  onConfirm,
}: RescheduleClassModalProps) {
  const insets = useSafeAreaInsets();
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!newDate || !newTime) {
      Alert.alert('Required Fields', 'Please select both a new date and time');
      return;
    }

    setIsSubmitting(true);
    try {
      await onConfirm(newDate, newTime);
      Alert.alert('Success', 'Class has been rescheduled successfully');
      onClose();
      // Reset form
      setNewDate('');
      setNewTime('');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to reschedule class');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={[styles.modalOverlay, { paddingTop: insets.top }]}>
        <Card style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Reschedule Class</Text>
              <Text style={styles.modalSubtitle}>{className}</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color={colors.text.secondary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContent}>
            {/* Current Schedule */}
            <View style={styles.currentSchedule}>
              <Text style={styles.sectionLabel}>Current Schedule</Text>
              <View style={styles.scheduleItem}>
                <Calendar size={18} color={colors.text.secondary} />
                <Text style={styles.scheduleText}>
                  {new Date(currentDate).toLocaleDateString('en-IN', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
              </View>
              <View style={styles.scheduleItem}>
                <Clock size={18} color={colors.text.secondary} />
                <Text style={styles.scheduleText}>{currentTime}</Text>
              </View>
            </View>

            {/* New Date */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>New Date *</Text>
              <TextInput
                style={styles.input}
                value={newDate}
                onChangeText={setNewDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={colors.text.disabled}
              />
              <Text style={styles.hint}>
                Format: YYYY-MM-DD (e.g., {new Date().toISOString().split('T')[0]})
              </Text>
            </View>

            {/* New Time */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>New Time *</Text>
              <TextInput
                style={styles.input}
                value={newTime}
                onChangeText={setNewTime}
                placeholder="HH:MM (24-hour format)"
                placeholderTextColor={colors.text.disabled}
              />
              <Text style={styles.hint}>
                Format: HH:MM in 24-hour format (e.g., 14:30 for 2:30 PM)
              </Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                ⚠️ Rescheduling a class will notify all registered students. Make sure the new time works for your schedule.
              </Text>
            </View>
          </ScrollView>

          <View style={styles.actions}>
            <Button
              title="Cancel"
              variant="secondary"
              onPress={onClose}
              style={styles.cancelButton}
            />
            <Button
              title={isSubmitting ? 'Rescheduling...' : 'Confirm Reschedule'}
              variant="primary"
              onPress={handleConfirm}
              disabled={isSubmitting || !newDate || !newTime}
              style={styles.confirmButton}
            />
          </View>
        </Card>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    maxHeight: '90%',
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  modalSubtitle: {
    ...typography.body,
    color: colors.text.secondary,
  },
  formContent: {
    maxHeight: 400,
  },
  currentSchedule: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  scheduleText: {
    ...typography.body,
    color: colors.text.primary,
  },
  formGroup: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  input: {
    ...typography.body,
    color: colors.text.primary,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
    minHeight: 44,
  },
  hint: {
    ...typography.bodyXs,
    color: colors.text.disabled,
    marginTop: spacing.xs / 2,
  },
  infoBox: {
    backgroundColor: colors.warning.light,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  infoText: {
    ...typography.bodySm,
    color: colors.warning.dark,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  cancelButton: {
    flex: 1,
  },
  confirmButton: {
    flex: 1,
  },
});

