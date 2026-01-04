import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Badge, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { Clock, MapPin, Users, X, Calendar, AlertCircle } from 'lucide-react-native';
import { useBookings } from '../../hooks';
import { useLeaveWaitlist } from '../../hooks/useClasses';
import { Booking } from '../../api/types';

export function WaitlistScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);

  // Fetch bookings - filter for waitlist items
  const { data: bookingsData, isLoading, refetch } = useBookings();
  const leaveWaitlist = useLeaveWaitlist();

  // Filter waitlist bookings
  const waitlistBookings = React.useMemo(() => {
    const bookings = bookingsData?.items || [];
    return bookings.filter((booking: Booking) => booking.status === 'waitlist');
  }, [bookingsData]);

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const handleLeaveWaitlist = (classId: string, className: string) => {
    Alert.alert(
      'Leave Waitlist?',
      `Are you sure you want to leave the waitlist for "${className}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Leave',
          style: 'destructive',
          onPress: async () => {
            try {
              await leaveWaitlist.mutateAsync(classId);
              Alert.alert('Success', 'You have left the waitlist');
              refetch();
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to leave waitlist');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Waitlist</Text>
        <Text style={styles.headerSubtitle}>
          {waitlistBookings.length} class{waitlistBookings.length !== 1 ? 'es' : ''} on waitlist
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {waitlistBookings.length === 0 ? (
          <Card style={styles.emptyCard}>
            <AlertCircle size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No Waitlist Items</Text>
            <Text style={styles.emptySubtext}>
              You're not currently on any waitlists. Join a waitlist from any full class.
            </Text>
          </Card>
        ) : (
          waitlistBookings.map((booking: Booking) => (
            <Card key={booking.id} style={styles.waitlistCard}>
              <View style={styles.cardHeader}>
                <View style={styles.classInfo}>
                  <Text style={styles.className}>{booking.class.name}</Text>
                  <View style={styles.positionContainer}>
                    <Badge variant="warning" size="sm">
                      Position #{booking.waitlistPosition || 'N/A'}
                    </Badge>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleLeaveWaitlist(booking.classId, booking.class.name)}
                >
                  <X size={20} color={colors.error.main} />
                </TouchableOpacity>
              </View>

              <View style={styles.classDetails}>
                <View style={styles.detailRow}>
                  <Calendar size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>
                    {new Date(booking.class.date).toLocaleDateString('en-IN', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Clock size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>{booking.class.time}</Text>
                </View>
                <View style={styles.detailRow}>
                  <MapPin size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>{booking.class.room}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Users size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>
                    {booking.class.instructor.name}
                  </Text>
                </View>
              </View>

              <View style={styles.infoBox}>
                <AlertCircle size={16} color={colors.warning.main} />
                <Text style={styles.infoText}>
                  You'll be notified automatically if a spot opens up. Check your notifications!
                </Text>
              </View>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    padding: spacing.md,
    paddingBottom: spacing.sm,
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 300,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text.primary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
    maxWidth: 300,
  },
  waitlistCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  positionContainer: {
    marginTop: spacing.xs,
  },
  removeButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  classDetails: {
    gap: spacing.sm,
    marginBottom: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  detailText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.warning.light,
    borderRadius: 8,
  },
  infoText: {
    ...typography.bodySm,
    color: colors.warning.dark,
    flex: 1,
  },
});

