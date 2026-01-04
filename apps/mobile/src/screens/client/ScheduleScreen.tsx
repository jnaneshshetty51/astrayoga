import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
  FlatList,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import { AnimatedRefreshControl } from '../../components/ui/AnimatedRefreshControl';
import { Clock, MapPin, User, X, Calendar } from 'lucide-react-native';
import { useUpcomingBookings, usePastBookings, useCancelBooking } from '../../hooks';
import { useNavigateToRootStack, useNavigateToClientTab } from '../../navigation/hooks';
import { useScreenTracking, useAnalytics } from '../../hooks';
import { Booking } from '../../api';

type TabType = 'upcoming' | 'past';

export function ScheduleScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const navigateToClientTab = useNavigateToClientTab();
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');

  // Track screen view
  useScreenTracking('Schedule', 'ScheduleScreen');
  const analytics = useAnalytics();

  // Fetch bookings from API
  const {
    data: upcomingData,
    isLoading: isLoadingUpcoming,
    isRefetching: isRefetchingUpcoming,
    refetch: refetchUpcoming,
  } = useUpcomingBookings();

  const {
    data: pastData,
    isLoading: isLoadingPast,
    isRefetching: isRefetchingPast,
    refetch: refetchPast,
  } = usePastBookings();

  const cancelBookingMutation = useCancelBooking();

  const upcomingBookings = upcomingData || [];
  const pastBookings = pastData || [];

  const handleCancelBooking = async (booking: Booking) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel ${booking.class.name}?`,
      [
        { text: 'Keep Booking', style: 'cancel' },
        {
          text: 'Cancel Class',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelBookingMutation.mutateAsync({
                bookingId: booking.id,
                classId: booking.classId
              });
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

              // Track booking cancellation
              analytics.trackBooking('cancelled', {
                bookingId: booking.id,
                classId: booking.classId,
                className: booking.class.name,
              });

              Alert.alert('Cancelled', 'Your booking has been cancelled.');
            } catch (error: any) {
              // Track cancellation error
              analytics.trackError(error, {
                screenName: 'Schedule',
                action: 'cancel_booking',
              });

              Alert.alert('Error', error.message || 'Failed to cancel booking.');
            }
          },
        },
      ]
    );
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Format time for display
  const formatTime = (time: string): string => {
    if (time.includes(':')) {
      const [hours, minutes] = time.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    return time;
  };

  const renderUpcomingClass = (booking: Booking) => {
    const classItem = booking.class;
    return (
      <Card
        key={booking.id}
        variant="outlined"
        style={styles.classCard}
        onPress={() => navigateToRootStack.toClassDetail(classItem.id)}
      >
        <View style={styles.classHeader}>
          <View>
            <Text style={styles.classDate}>{formatDate(classItem.date)}</Text>
            <Text style={styles.classTime}>{formatTime(classItem.time)}</Text>
          </View>
          {booking.status === 'waitlist' ? (
            <Badge
              label={`Waitlist #${booking.waitlistPosition || 0}`}
              variant="warning"
              size="sm"
            />
          ) : (
            <Badge label="Confirmed" variant="success" size="sm" />
          )}
        </View>

        <Text style={styles.className}>{classItem.name}</Text>

        <View style={styles.classDetails}>
          <View style={styles.classDetail}>
            <User size={14} color={colors.text.muted} />
            <Text style={styles.classDetailText}>{classItem.instructor.name}</Text>
          </View>
          <View style={styles.classDetail}>
            <Clock size={14} color={colors.text.muted} />
            <Text style={styles.classDetailText}>{classItem.duration} min</Text>
          </View>
          <View style={styles.classDetail}>
            <MapPin size={14} color={colors.text.muted} />
            <Text style={styles.classDetailText}>{classItem.room}</Text>
          </View>
        </View>

        <View style={styles.classActions}>
          {booking.status === 'waitlist' && (
            <TouchableOpacity
              style={styles.waitlistButton}
              onPress={() => {
                // Navigate to waitlist screen
                // Since we're in a tab navigator, we can use navigation
                // For now, show info about waitlist position
                Alert.alert(
                  'Waitlist Position',
                  `You're #${booking.waitlistPosition || 0} on the waitlist. Visit the Waitlist tab to manage your waitlist items.`,
                  [{ text: 'OK' }]
                );
              }}
            >
              <Text style={styles.waitlistButtonText}>View Waitlist</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => handleCancelBooking(booking)}
            disabled={cancelBookingMutation.isPending}
          >
            <X size={16} color={colors.error.main} />
            <Text style={styles.cancelText}>
              {cancelBookingMutation.isPending ? 'Cancelling...' : booking.status === 'waitlist' ? 'Leave' : 'Cancel'}
            </Text>
          </TouchableOpacity>
        </View>
      </Card>
    );
  };

  const renderPastClass = (booking: Booking) => {
    const classItem = booking.class;
    return (
      <Card
        key={booking.id}
        variant="outlined"
        style={styles.pastClassCard}
        onPress={() => navigateToRootStack.toClassDetail(classItem.id)}
      >
        <View style={styles.pastClassContent}>
          <View>
            <Text style={styles.pastClassName}>{classItem.name}</Text>
            <Text style={styles.pastClassDetails}>
              {formatDate(classItem.date)} · {formatTime(classItem.time)}
            </Text>
            <Text style={styles.pastClassInstructor}>
              with {classItem.instructor.name}
            </Text>
          </View>
          <Badge
            label={booking.attended ? 'Attended' : booking.status === 'no_show' ? 'No Show' : 'Missed'}
            variant={booking.attended ? 'success' : 'error'}
            size="sm"
          />
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Classes</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'upcoming' && styles.tabTextActive,
            ]}
          >
            Upcoming ({upcomingBookings.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'past' && styles.tabActive]}
          onPress={() => setActiveTab('past')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'past' && styles.tabTextActive,
            ]}
          >
            Past ({pastBookings.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <AnimatedRefreshControl
            refreshing={activeTab === 'upcoming' ? isRefetchingUpcoming : isRefetchingPast}
            onRefresh={activeTab === 'upcoming' ? refetchUpcoming : refetchPast}
          />
        }
      >
        {activeTab === 'upcoming' ? (
          isLoadingUpcoming ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.sage[500]} />
              <Text style={styles.loadingText}>Loading bookings...</Text>
            </View>
          ) : upcomingBookings.length > 0 ? (
            <FlatList
              data={upcomingBookings}
              renderItem={({ item }) => renderUpcomingClass(item)}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={50}
              initialNumToRender={10}
              windowSize={10}
              getItemLayout={(data, index) => ({
                length: 180,
                offset: 180 * index,
                index,
              })}
            />
          ) : (
            <View style={styles.emptyState}>
              <Calendar size={48} color={colors.text.muted} style={styles.emptyIcon} />
              <Text style={styles.emptyTitle}>No upcoming classes</Text>
              <Text style={styles.emptySubtitle}>
                Book a class to start your yoga journey
              </Text>
              <Button
                title="Browse Classes"
                variant="primary"
                size="md"
                onPress={() => navigateToClientTab.toBook()}
              />
            </View>
          )
        ) : isLoadingPast ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading history...</Text>
          </View>
        ) : pastBookings.length > 0 ? (
          <FlatList
            data={pastBookings}
            renderItem={({ item }) => renderPastClass(item)}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={50}
            initialNumToRender={10}
            windowSize={10}
            getItemLayout={(data, index) => ({
              length: 120,
              offset: 120 * index,
              index,
            })}
          />
        ) : (
          <View style={styles.emptyState}>
            <Calendar size={48} color={colors.text.muted} style={styles.emptyIcon} />
            <Text style={styles.emptyTitle}>No past classes</Text>
            <Text style={styles.emptySubtitle}>
              Your class history will appear here
            </Text>
          </View>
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
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
  },
  tabs: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.sand[200],
    borderRadius: borderRadius.lg,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  tabActive: {
    backgroundColor: colors.background.secondary,
    shadowColor: colors.sand[900],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.text.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  classCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  classDate: {
    ...typography.label,
    color: colors.sage[600],
  },
  classTime: {
    ...typography.h4,
    color: colors.text.primary,
  },
  className: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  classDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  classDetailText: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  classActions: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    paddingTop: spacing.md,
    marginTop: spacing.sm,
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
  },
  cancelText: {
    ...typography.bodySm,
    color: colors.error.main,
    fontWeight: '500',
  },
  pastClassCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  pastClassContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  pastClassName: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  pastClassDetails: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  pastClassInstructor: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  emptyIcon: {
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  waitlistButton: {
    backgroundColor: colors.warning.light,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  waitlistButtonText: {
    ...typography.bodySm,
    color: colors.warning.dark,
    fontWeight: '600',
    textAlign: 'center',
  },
});

