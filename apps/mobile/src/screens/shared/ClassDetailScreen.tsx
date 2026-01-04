import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Linking,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Avatar, Button, SuccessAnimation } from '../../components/ui';
import { useRootRoute, useNavigateToRootStack } from '../../navigation/hooks';
import {
  Clock,
  MapPin,
  Users,
  Calendar,
  Star,
  ChevronLeft,
  Check,
  AlertCircle,
  Sparkles,
  Info,
  Share2,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useClass, useBookClass, useJoinWaitlist } from '../../hooks';
import { generateClassLink } from '../../services/deepLinking';
import { useScreenTracking, useAnalytics } from '../../hooks';

export function ClassDetailScreen() {
  const navigation = useNavigation();
  const navigate = useNavigateToRootStack();
  const route = useRootRoute('ClassDetail');
  const { classId } = route.params;
  const [isBooking, setIsBooking] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Track screen view
  useScreenTracking('ClassDetail', 'ClassDetailScreen');
  const analytics = useAnalytics();

  // Fetch class details from API
  const { data: classItem, isLoading, error } = useClass(classId);
  const bookClass = useBookClass();
  const joinWaitlist = useJoinWaitlist();

  // Track class view
  useEffect(() => {
    if (classItem) {
      analytics.track('class_viewed', 'Class Viewed', {
        classId: classItem.id,
        className: classItem.name,
        instructorId: classItem.instructor.id,
        date: classItem.date,
      });
    }
  }, [classItem, analytics]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Class Details</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.sage[500]} />
          <Text style={styles.loadingText}>Loading class details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !classItem) {
    return (
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <ChevronLeft size={24} color={colors.text.primary} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Class Details</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.errorContainer}>
          <AlertCircle size={48} color={colors.error.main} />
          <Text style={styles.errorTitle}>Class not found</Text>
          <Text style={styles.errorText}>
            This class may have been cancelled or doesn't exist.
          </Text>
          <Button
            title="Go Back"
            variant="primary"
            onPress={() => navigation.goBack()}
            style={styles.errorButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  const spotsLeft = classItem.capacity - classItem.booked;
  const isFull = spotsLeft <= 0;
  const isAlmostFull = spotsLeft <= 3 && spotsLeft > 0;
  const occupancyPercent = (classItem.booked / classItem.capacity) * 100;

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (time: string): string => {
    if (time.includes(':')) {
      const [hours, minutes] = time.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    return time;
  };

  const handleBook = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsBooking(true);

    try {
      const result = await bookClass.mutateAsync(classId);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Show success animation
      setShowSuccess(true);
      
      // Track booking creation
      analytics.trackBooking('created', {
        bookingId: result.booking.id,
        classId,
        className: classItem?.name,
      });
      
      // Navigate after animation
      setTimeout(() => {
        setShowSuccess(false);
        navigate.toBookingConfirmation(classId, result.booking.id);
      }, 2000);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      
      // Track booking error
      analytics.trackError(error, {
        screenName: 'ClassDetail',
        action: 'book_class',
      });
      
      Alert.alert(
        'Booking Failed',
        error?.message || 'Unable to book this class. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsBooking(false);
    }
  };

  const handleJoinWaitlist = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    try {
      const result = await joinWaitlist.mutateAsync(classId);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        'Waitlist Joined! ✅',
        `You're position #${result.position} on the waitlist. We'll notify you if a spot opens up.`,
        [{ text: 'OK' }]
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        'Waitlist Failed',
        error?.message || 'Unable to join waitlist. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleShare = async () => {
    if (!classItem) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    try {
      const deepLink = generateClassLink(classId);
      const shareMessage = `Check out ${classItem.name} with ${classItem.instructor.name}!\n\n` +
        `Date: ${formatDate(classItem.date)}\n` +
        `Time: ${formatTime(classItem.time)}\n` +
        `Level: ${classItem.level}\n` +
        `Location: ${classItem.room}\n\n` +
        `View details: ${deepLink}`;

      await Share.share({
        message: shareMessage,
        title: classItem.name,
        url: deepLink, // iOS will use this for rich previews
      });
    } catch (error: any) {
      console.error('Share error:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft size={24} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Class Details</Text>
        <TouchableOpacity
          style={styles.shareButton}
          onPress={handleShare}
        >
          <Share2 size={20} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Class Type & Level Badges */}
        <View style={styles.badgeContainer}>
          <Badge label={classItem.type} variant="sage" size="md" />
          <Badge
            label={classItem.level}
            variant={
              classItem.level === 'Beginner'
                ? 'sage'
                : classItem.level === 'Intermediate'
                ? 'info'
                : classItem.level === 'Advanced'
                ? 'warning'
                : 'neutral'
            }
            size="md"
          />
        </View>

        {/* Class Name */}
        <Text style={styles.className}>{classItem.name}</Text>

        {/* Date & Time Card */}
        <Card variant="elevated" style={styles.dateTimeCard}>
          <View style={styles.dateTimeRow}>
            <View style={styles.dateTimeItem}>
              <View style={styles.iconContainer}>
                <Calendar size={20} color={colors.sage[600]} />
              </View>
              <View style={styles.dateTimeContent}>
                <Text style={styles.dateTimeLabel}>Date</Text>
                <Text style={styles.dateTimeValue}>{formatDate(classItem.date)}</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.dateTimeItem}>
              <View style={styles.iconContainer}>
                <Clock size={20} color={colors.sage[600]} />
              </View>
              <View style={styles.dateTimeContent}>
                <Text style={styles.dateTimeLabel}>Time</Text>
                <Text style={styles.dateTimeValue}>
                  {formatTime(classItem.time)} • {classItem.duration} min
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.locationSection}>
            <MapPin size={16} color={colors.sage[600]} />
            <Text style={styles.locationText}>{classItem.room}</Text>
          </View>
        </Card>

        {/* Availability Status */}
        <Card
          variant={isFull ? 'outlined' : 'elevated'}
          style={[
            styles.availabilityCard,
            isFull && styles.availabilityCardFull,
            isAlmostFull && !isFull && styles.availabilityCardWarning,
          ]}
        >
          <View style={styles.availabilityHeader}>
            <View style={styles.availabilityIcon}>
              {isFull ? (
                <AlertCircle size={20} color={colors.error.main} />
              ) : (
                <Users size={20} color={isAlmostFull ? colors.warning.main : colors.sage[600]} />
              )}
            </View>
            <View style={styles.availabilityInfo}>
              <Text style={[
                styles.availabilityTitle,
                isFull && styles.availabilityTitleFull,
                isAlmostFull && !isFull && styles.availabilityTitleWarning,
              ]}>
                {isFull ? 'Class Full' : `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} available`}
              </Text>
              <Text style={styles.availabilitySubtitle}>
                {classItem.booked} of {classItem.capacity} booked
                {classItem.waitlistCount > 0 && ` • ${classItem.waitlistCount} on waitlist`}
              </Text>
            </View>
          </View>
          <View style={styles.capacityBarContainer}>
            <View style={styles.capacityBar}>
              <View
                style={[
                  styles.capacityFill,
                  { width: `${occupancyPercent}%` },
                  isFull && styles.capacityFillFull,
                  isAlmostFull && !isFull && styles.capacityFillWarning,
                ]}
              />
            </View>
          </View>
        </Card>

        {/* Instructor Card */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Instructor</Text>
        </View>

        <Card variant="outlined" style={styles.instructorCard}>
          <View style={styles.instructorRow}>
            <Avatar name={classItem.instructor.name} size="lg" />
            <View style={styles.instructorInfo}>
              <Text style={styles.instructorName}>{classItem.instructor.name}</Text>
              {classItem.instructor.rating && (
                <View style={styles.ratingRow}>
                  <Star size={14} color={colors.warning.main} fill={colors.warning.main} />
                  <Text style={styles.ratingText}>
                    {classItem.instructor.rating.toFixed(1)}
                  </Text>
                  {classItem.instructor.totalStudents && (
                    <Text style={styles.ratingCount}>
                      ({classItem.instructor.totalStudents} students)
                    </Text>
                  )}
                </View>
              )}
              {classItem.instructor.bio && (
                <Text style={styles.instructorBio} numberOfLines={2}>
                  {classItem.instructor.bio}
                </Text>
              )}
              {classItem.instructor.specializations && classItem.instructor.specializations.length > 0 && (
                <View style={styles.specializations}>
                  {classItem.instructor.specializations.slice(0, 3).map((spec, idx) => (
                    <Badge key={idx} label={spec} variant="neutral" size="sm" />
                  ))}
                </View>
              )}
            </View>
          </View>
        </Card>

        {/* Description */}
        {classItem.description && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>About this class</Text>
            </View>
            <Text style={styles.description}>{classItem.description}</Text>
          </>
        )}

        {/* Amenities */}
        {classItem.amenities && classItem.amenities.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>What's included</Text>
            </View>
            <Card variant="outlined" style={styles.amenitiesCard}>
              {classItem.amenities.map((amenity, index) => (
                <View key={index} style={styles.amenityItem}>
                  <View style={styles.amenityIcon}>
                    <Check size={16} color={colors.sage[600]} />
                  </View>
                  <Text style={styles.amenityText}>{amenity}</Text>
                </View>
              ))}
            </Card>
          </>
        )}

        {/* Info Banner */}
        {isAlmostFull && !isFull && (
          <Card variant="outlined" style={styles.infoBanner}>
            <Info size={18} color={colors.warning.main} />
            <Text style={styles.infoText}>
              Only {spotsLeft} {spotsLeft === 1 ? 'spot' : 'spots'} left! Book now to secure your place.
            </Text>
          </Card>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomCTA}>
        <View style={styles.priceInfo}>
          <Sparkles size={16} color={colors.sage[600]} />
          <Text style={styles.priceText}>Included in your membership</Text>
        </View>
        <Button
          title={
            isBooking
              ? 'Booking...'
              : bookClass.isPending
              ? 'Processing...'
              : isFull
              ? `Join Waitlist${classItem.waitlistCount ? ` (${classItem.waitlistCount} ahead)` : ''}`
              : 'Book This Class'
          }
          variant={isFull ? 'outline' : 'primary'}
          size="lg"
          fullWidth
          onPress={isFull ? handleJoinWaitlist : handleBook}
          disabled={isBooking || bookClass.isPending || joinWaitlist.isPending}
          loading={isBooking || bookClass.isPending || joinWaitlist.isPending}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  successOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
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
    backgroundColor: colors.background.primary,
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
    fontWeight: '600',
  },
  headerSpacer: {
    width: 40,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['2xl'],
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  className: {
    ...typography.h1,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    lineHeight: 36,
  },
  dateTimeCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.sage[50],
  },
  dateTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  dateTimeItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateTimeContent: {
    flex: 1,
  },
  dateTimeLabel: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  dateTimeValue: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.light,
    marginHorizontal: spacing.md,
  },
  locationSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  locationText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  availabilityCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
    backgroundColor: colors.sage[50],
    borderWidth: 2,
    borderColor: colors.sage[200],
  },
  availabilityCardFull: {
    backgroundColor: colors.error.light,
    borderColor: colors.error.main,
  },
  availabilityCardWarning: {
    backgroundColor: colors.warning.light,
    borderColor: colors.warning.main,
  },
  availabilityHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  availabilityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  availabilityInfo: {
    flex: 1,
  },
  availabilityTitle: {
    ...typography.h5,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs / 2,
  },
  availabilityTitleFull: {
    color: colors.error.main,
  },
  availabilityTitleWarning: {
    color: colors.warning.main,
  },
  availabilitySubtitle: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  capacityBarContainer: {
    marginTop: spacing.sm,
  },
  capacityBar: {
    height: 8,
    backgroundColor: colors.background.primary,
    borderRadius: 4,
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    backgroundColor: colors.sage[500],
    borderRadius: 4,
  },
  capacityFillFull: {
    backgroundColor: colors.error.main,
  },
  capacityFillWarning: {
    backgroundColor: colors.warning.main,
  },
  sectionHeader: {
    marginBottom: spacing.md,
    marginTop: spacing.md,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
    fontWeight: '600',
  },
  instructorCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  instructorInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  instructorName: {
    ...typography.h5,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  ratingText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  ratingCount: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  instructorBio: {
    ...typography.bodySm,
    color: colors.text.muted,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  specializations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  description: {
    ...typography.body,
    color: colors.text.secondary,
    lineHeight: 24,
    marginBottom: spacing.xl,
  },
  amenitiesCard: {
    padding: spacing.md,
    marginBottom: spacing.xl,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    paddingVertical: spacing.xs,
  },
  amenityIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.sage[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  amenityText: {
    ...typography.body,
    color: colors.text.secondary,
    flex: 1,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    backgroundColor: colors.warning.light,
    borderColor: colors.warning.main,
    marginBottom: spacing.xl,
  },
  infoText: {
    ...typography.bodySm,
    color: colors.warning.main,
    flex: 1,
    fontWeight: '500',
  },
  bottomCTA: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    backgroundColor: colors.background.primary,
    gap: spacing.sm,
  },
  priceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  priceText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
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
    paddingVertical: spacing['4xl'],
    paddingHorizontal: spacing.xl,
  },
  errorTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  errorText: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  errorButton: {
    marginTop: spacing.md,
  },
});
