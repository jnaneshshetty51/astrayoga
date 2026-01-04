import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Share,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button } from '../../components/ui';
import { RootStackParamList } from '../../navigation/types';
import {
  CheckCircle,
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  CalendarPlus,
  Share2,
  ExternalLink,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import * as Calendar from 'expo-calendar';
import { useBooking } from '../../hooks';
import { useNavigateToRootStack, useNavigateToClientTab } from '../../navigation/hooks';
import { generateBookingLink } from '../../services/deepLinking';

type RouteProps = RouteProp<RootStackParamList, 'BookingConfirmation'>;

export function BookingConfirmationScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const navigateToClientTab = useNavigateToClientTab();
  const route = useRoute<RouteProps>();
  const { bookingId, classId } = route.params;

  const [addingToCalendar, setAddingToCalendar] = useState(false);

  // Fetch booking details from API
  const {
    data: booking,
    isLoading,
    isError,
    error,
  } = useBooking(bookingId);

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Format time for display
  const formatTime = (timeString: string): string => {
    if (timeString.includes(':')) {
      const [hours, minutes] = timeString.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    return timeString;
  };

  // Add booking to device calendar
  const handleAddToCalendar = async () => {
    if (!booking) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setAddingToCalendar(true);

    try {
      // Request calendar permissions
      const { status } = await Calendar.requestCalendarPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Required',
          'Calendar permission is required to add events.'
        );
        setAddingToCalendar(false);
        return;
      }

      // Get default calendar
      const calendars = await Calendar.getCalendarsAsync(Calendar.EntityTypes.EVENT);
      const defaultCalendar = calendars.find((cal) => cal.allowsModifications) || calendars[0];

      if (!defaultCalendar) {
        Alert.alert('Error', 'No calendar available');
        setAddingToCalendar(false);
        return;
      }

      // Create event date
      const classDate = new Date(booking.class.date);
      const [hours, minutes] = booking.class.time.split(':').map(Number);
      classDate.setHours(hours, minutes, 0, 0);
      const endDate = new Date(classDate);
      endDate.setMinutes(endDate.getMinutes() + booking.class.duration);

      // Create calendar event
      const eventId = await Calendar.createEventAsync(defaultCalendar.id, {
        title: booking.class.name,
        notes: `Yoga class with ${booking.class.instructor.name}\nLocation: ${booking.class.room}`,
        location: booking.class.room,
        startDate: classDate,
        endDate: endDate,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        alarms: [
          {
            relativeOffset: -15, // 15 minutes before
            method: Calendar.AlarmMethod.ALARM,
          },
        ],
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Success', 'Class added to your calendar!');
    } catch (error: any) {
      console.error('Calendar error:', error);
      Alert.alert('Error', error.message || 'Failed to add to calendar.');
    } finally {
      setAddingToCalendar(false);
    }
  };

  // Share booking link
  const handleShare = async () => {
    if (!booking) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      const deepLink = generateBookingLink(classId, bookingId);
      const shareMessage = `I've booked ${booking.class.name} with ${booking.class.instructor.name}!\n\n` +
        `Date: ${formatDate(booking.class.date)}\n` +
        `Time: ${formatTime(booking.class.time)}\n` +
        `Location: ${booking.class.room}\n\n` +
        `View details: ${deepLink}`;

      await Share.share({
        message: shareMessage,
        title: 'Yoga Class Booking',
        url: deepLink, // iOS will use this for rich previews
      });
    } catch (error: any) {
      console.error('Share error:', error);
    }
  };

  const handleViewClassDetails = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigateToRootStack.toClassDetail(classId);
  };

  const handleViewSchedule = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigateToClientTab.toSchedule();
  };

  const handleBackToHome = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigateToClientTab.toHome();
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.sage[500]} />
          <Text style={styles.loadingText}>Loading booking details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !booking) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            {error?.message || 'Failed to load booking details'}
          </Text>
          <Button title="Go Back" onPress={handleBackToHome} />
        </View>
      </SafeAreaView>
    );
  }

  const classItem = booking.class;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Success Icon */}
        <View style={styles.successIconContainer}>
          <CheckCircle size={80} color={colors.success.main} strokeWidth={1.5} />
        </View>

        {/* Success Message */}
        <Text style={styles.title}>Booking Confirmed!</Text>
        <Text style={styles.subtitle}>
          You're all set for your yoga class
        </Text>

        {/* Booking Details Card */}
        <Card variant="elevated" style={styles.detailsCard}>
          <TouchableOpacity onPress={handleViewClassDetails}>
            <Text style={styles.className}>{classItem.name}</Text>
            <Text style={styles.instructor}>with {classItem.instructor.name}</Text>
            <View style={styles.viewDetailsLink}>
              <Text style={styles.viewDetailsText}>View class details</Text>
              <ExternalLink size={14} color={colors.sage[600]} />
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <CalendarIcon size={18} color={colors.sage[600]} />
            <Text style={styles.detailText}>{formatDate(classItem.date)}</Text>
          </View>

          <View style={styles.detailRow}>
            <Clock size={18} color={colors.sage[600]} />
            <Text style={styles.detailText}>
              {formatTime(classItem.time)} ({classItem.duration} min)
            </Text>
          </View>

          <View style={styles.detailRow}>
            <MapPin size={18} color={colors.sage[600]} />
            <Text style={styles.detailText}>{classItem.room}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.confirmationRow}>
            <Text style={styles.confirmationLabel}>Confirmation #</Text>
            <Text style={styles.confirmationNumber}>{booking.id}</Text>
          </View>

          {booking.status === 'waitlist' && booking.waitlistPosition && (
            <View style={styles.waitlistBadge}>
              <Text style={styles.waitlistText}>
                Waitlist Position: #{booking.waitlistPosition}
              </Text>
            </View>
          )}
        </Card>

        {/* Tips */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>Before your class</Text>
          <Text style={styles.tipsText}>
            • Arrive 10 minutes early{'\n'}
            • Wear comfortable clothing{'\n'}
            • Bring a water bottle{'\n'}
            • Mats are provided
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={handleAddToCalendar}
            disabled={addingToCalendar}
          >
            {addingToCalendar ? (
              <ActivityIndicator size="small" color={colors.sage[600]} />
            ) : (
              <CalendarPlus size={20} color={colors.sage[600]} />
            )}
            <Text style={styles.quickActionText}>
              {addingToCalendar ? 'Adding...' : 'Add to Calendar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={handleShare}
          >
            <Share2 size={20} color={colors.sage[600]} />
            <Text style={styles.quickActionText}>Share</Text>
          </TouchableOpacity>
        </View>

        {/* Tips */}
        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>Before your class</Text>
          <Text style={styles.tipsText}>
            • Arrive 10 minutes early{'\n'}
            • Wear comfortable clothing{'\n'}
            • Bring a water bottle{'\n'}
            • Mats are provided
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Button
            title="View My Schedule"
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleViewSchedule}
          />
          <Button
            title="Back to Home"
            variant="ghost"
            size="lg"
            fullWidth
            onPress={handleBackToHome}
          />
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
    paddingTop: spacing['3xl'],
    alignItems: 'center',
    paddingBottom: spacing['3xl'],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  errorText: {
    ...typography.body,
    color: colors.error.main,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  successIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.success.light,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  detailsCard: {
    width: '100%',
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  className: {
    ...typography.h4,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  instructor: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  viewDetailsLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  viewDetailsText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border.light,
    marginVertical: spacing.lg,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  detailText: {
    ...typography.body,
    color: colors.text.secondary,
  },
  confirmationRow: {
    alignItems: 'center',
  },
  confirmationLabel: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  confirmationNumber: {
    ...typography.h5,
    color: colors.sage[600],
    fontFamily: 'monospace',
    textAlign: 'center',
  },
  waitlistBadge: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.warning.light,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  waitlistText: {
    ...typography.bodySm,
    color: colors.warning.dark,
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.md,
    width: '100%',
    marginBottom: spacing.xl,
  },
  quickActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.sage[50],
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.sage[200],
  },
  quickActionText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '500',
  },
  tipsContainer: {
    width: '100%',
    backgroundColor: colors.sage[50],
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xl,
  },
  tipsTitle: {
    ...typography.label,
    color: colors.sage[700],
    marginBottom: spacing.sm,
  },
  tipsText: {
    ...typography.bodySm,
    color: colors.sage[600],
    lineHeight: 22,
  },
  buttonsContainer: {
    width: '100%',
    gap: spacing.sm,
    marginTop: 'auto',
    paddingBottom: spacing.xl,
  },
});

