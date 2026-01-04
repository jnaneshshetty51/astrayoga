import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card } from './Card';
import { Button } from './Button';

export interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

export interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  placeholder?: string;
  style?: any;
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = 'Select date range',
  style,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempStart, setTempStart] = useState<Date | null>(value.startDate);
  const [tempEnd, setTempEnd] = useState<Date | null>(value.endDate);

  const formatDate = (date: Date | null): string => {
    if (!date) return '';
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatRange = (): string => {
    if (!value.startDate && !value.endDate) return placeholder;
    if (value.startDate && value.endDate) {
      return `${formatDate(value.startDate)} - ${formatDate(value.endDate)}`;
    }
    if (value.startDate) return `From ${formatDate(value.startDate)}`;
    if (value.endDate) return `Until ${formatDate(value.endDate)}`;
    return placeholder;
  };

  const handleApply = () => {
    onChange({
      startDate: tempStart,
      endDate: tempEnd,
    });
    setIsOpen(false);
  };

  const handleReset = () => {
    setTempStart(null);
    setTempEnd(null);
    onChange({ startDate: null, endDate: null });
  };

  // Generate calendar month
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth()));

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (number | null)[] = [];
    // Fill empty slots for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Fill days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentMonth(newMonth);
  };

  const isDateSelected = (day: number): 'start' | 'end' | 'range' | null => {
    if (!day) return null;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

    if (tempStart && tempStart.getTime() === date.getTime()) return 'start';
    if (tempEnd && tempEnd.getTime() === date.getTime()) return 'end';
    if (tempStart && tempEnd) {
      const dateTime = date.getTime();
      const startTime = tempStart.getTime();
      const endTime = tempEnd.getTime();
      if (dateTime > startTime && dateTime < endTime) return 'range';
    }
    return null;
  };

  const handleDatePress = (day: number) => {
    if (!day) return;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

    if (!tempStart || (tempStart && tempEnd)) {
      // Start new selection
      setTempStart(date);
      setTempEnd(null);
    } else if (tempStart && !tempEnd) {
      // Complete selection
      if (date < tempStart) {
        // Selected date is before start, swap them
        setTempEnd(tempStart);
        setTempStart(date);
      } else {
        setTempEnd(date);
      }
    }
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.trigger, style]}
        onPress={() => setIsOpen(true)}
      >
        <Calendar size={20} color={colors.text.secondary} />
        <Text style={[styles.triggerText, (!value.startDate && !value.endDate) ? styles.triggerTextPlaceholder : undefined]}>
          {formatRange()}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setIsOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <Card style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Date Range</Text>
              <TouchableOpacity onPress={() => setIsOpen(false)}>
                <X size={24} color={colors.text.secondary} />
              </TouchableOpacity>
            </View>

            {/* Month Navigation */}
            <View style={styles.monthHeader}>
              <TouchableOpacity onPress={() => navigateMonth('prev')}>
                <ChevronLeft size={24} color={colors.text.primary} />
              </TouchableOpacity>
              <Text style={styles.monthName}>{monthName}</Text>
              <TouchableOpacity onPress={() => navigateMonth('next')}>
                <ChevronRight size={24} color={colors.text.primary} />
              </TouchableOpacity>
            </View>

            {/* Calendar */}
            <View style={styles.calendar}>
              {/* Day labels */}
              <View style={styles.dayLabels}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <Text key={day} style={styles.dayLabel}>
                    {day}
                  </Text>
                ))}
              </View>

              {/* Days grid */}
              <View style={styles.daysGrid}>
                {days.map((day, index) => {
                  const selection = day ? isDateSelected(day) : null;
                  const isToday = day &&
                    new Date().toDateString() ===
                    new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toDateString();

                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.dayCell,
                        selection === 'start' ? styles.dayCellStart : undefined,
                        selection === 'end' ? styles.dayCellEnd : undefined,
                        selection === 'range' ? styles.dayCellRange : undefined,
                        isToday ? styles.dayCellToday : undefined,
                      ]}
                      onPress={() => handleDatePress(day || 0)}
                      disabled={!day}
                    >
                      {day && (
                        <Text
                          style={[
                            styles.dayText,
                            selection ? styles.dayTextSelected : undefined,
                            (isToday && !selection) ? styles.dayTextToday : undefined,
                          ]}
                        >
                          {day}
                        </Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
              <Button
                variant="secondary"
                title="Reset"
                onPress={handleReset}
                style={styles.resetButton}
              />
              <Button
                variant="primary"
                title="Apply"
                onPress={handleApply}
                style={styles.applyButton}
              />
            </View>
          </Card>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.light,
    minHeight: 44,
  },
  triggerText: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
  triggerTextPlaceholder: {
    color: colors.text.disabled,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    padding: spacing.lg,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.text.primary,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  monthName: {
    ...typography.h4,
    color: colors.text.primary,
    fontWeight: '600',
  },
  calendar: {
    marginBottom: spacing.lg,
  },
  dayLabels: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: spacing.sm,
  },
  dayLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '600',
    width: 40,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  dayCell: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  dayCellStart: {
    backgroundColor: colors.sage[500],
    borderTopLeftRadius: borderRadius.full,
    borderBottomLeftRadius: borderRadius.full,
  },
  dayCellEnd: {
    backgroundColor: colors.sage[500],
    borderTopRightRadius: borderRadius.full,
    borderBottomRightRadius: borderRadius.full,
  },
  dayCellRange: {
    backgroundColor: colors.sage[100],
  },
  dayCellToday: {
    borderWidth: 1,
    borderColor: colors.sage[600],
  },
  dayText: {
    ...typography.bodySm,
    color: colors.text.primary,
  },
  dayTextSelected: {
    color: colors.text.inverse,
    fontWeight: '600',
  },
  dayTextToday: {
    color: colors.sage[600],
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  resetButton: {
    flex: 1,
  },
  applyButton: {
    flex: 1,
  },
});

