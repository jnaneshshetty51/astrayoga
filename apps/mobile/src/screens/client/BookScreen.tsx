import React, { useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  FlatList,
  ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Input, Avatar, SkeletonCard, SuccessAnimation, Button } from '../../components/ui';
import { AnimatedRefreshControl } from '../../components/ui/AnimatedRefreshControl';
import { Search, Clock, MapPin, User, ChevronRight, Star, Filter, X } from 'lucide-react-native';
import { useClasses, useBookClass, useScreenTracking, useAnalytics } from '../../hooks';
import { ClassType } from '../../api';
import { useNavigateToRootStack } from '../../navigation/hooks';
import * as Haptics from 'expo-haptics';

// Class type filter options
const CLASS_TYPES = ['All', 'Vinyasa', 'Hatha', 'Restorative', 'Power', 'Yin'];

// Generate days for the week
const generateDays = () => {
  const days = [];
  const today = new Date();
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    days.push({
      key: date.toISOString().split('T')[0],
      label: dayNames[date.getDay()],
      date: date.getDate().toString(),
      isToday: i === 0,
      fullDate: date,
    });
  }
  return days;
};

export function BookScreen() {
  // Track screen view
  useScreenTracking('Book', 'BookScreen');
  const analytics = useAnalytics();
  const navigate = useNavigateToRootStack();
  const [selectedDay, setSelectedDay] = useState(() => generateDays()[0].key);
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const days = useMemo(() => generateDays(), []);

  const bookClass = useBookClass();

  // Fetch classes from API
  const {
    data: classesData,
    isLoading,
    isRefetching,
    refetch,
  } = useClasses({
    date: selectedDay,
    type: selectedType !== 'All' ? selectedType : undefined,
  });

  const [showFilters, setShowFilters] = useState(false);
  const [filterTime, setFilterTime] = useState<string | null>(null);
  const [filterLocation, setFilterLocation] = useState<string | null>(null);
  const [filterInstructor, setFilterInstructor] = useState<string | null>(null);

  // Filter classes by search query and filters (client-side)
  const filteredClasses = useMemo(() => {
    const classes = classesData?.items || [];
    return classes.filter((classItem) => {
      // Search filter
      if (searchQuery) {
        const matchesSearch =
          classItem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          classItem.instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          classItem.room.toLowerCase().includes(searchQuery.toLowerCase());
        if (!matchesSearch) return false;
      }

      // Time filter (morning, afternoon, evening)
      if (filterTime) {
        const classHour = parseInt(classItem.time.split(':')[0]);
        const isMorning = classHour >= 6 && classHour < 12;
        const isAfternoon = classHour >= 12 && classHour < 17;
        const isEvening = classHour >= 17 && classHour < 22;

        if (filterTime === 'morning' && !isMorning) return false;
        if (filterTime === 'afternoon' && !isAfternoon) return false;
        if (filterTime === 'evening' && !isEvening) return false;
      }

      // Location filter
      if (filterLocation && classItem.room.toLowerCase() !== filterLocation.toLowerCase()) {
        return false;
      }

      // Instructor filter
      if (filterInstructor && classItem.instructor.name.toLowerCase() !== filterInstructor.toLowerCase()) {
        return false;
      }

      return true;
    });
  }, [classesData?.items, searchQuery, filterTime, filterLocation, filterInstructor]);

  // Get unique locations and instructors for filter dropdowns
  const uniqueLocations = useMemo(() => {
    const classes = classesData?.items || [];
    return Array.from(new Set(classes.map(c => c.room))).sort();
  }, [classesData?.items]);

  const uniqueInstructors = useMemo(() => {
    const classes = classesData?.items || [];
    return Array.from(new Set(classes.map(c => c.instructor.name))).sort();
  }, [classesData?.items]);

  // Active filter count (including new filters)
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (selectedType !== 'All') count++;
    if (searchQuery) count++;
    if (filterTime) count++;
    if (filterLocation) count++;
    if (filterInstructor) count++;
    return count;
  }, [selectedType, searchQuery, filterTime, filterLocation, filterInstructor]);

  const clearFilters = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedType('All');
    setSearchQuery('');
    setFilterTime(null);
    setFilterLocation(null);
    setFilterInstructor(null);
    setShowFilters(false);
  };

  const handleDaySelect = (dayKey: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedDay(dayKey);
  };

  const handleTypeSelect = (type: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedType(type);
  };

  const handleQuickBook = async (classItem: ClassType, e: any) => {
    e?.stopPropagation();
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const result = await bookClass.mutateAsync(classItem.id);

      // Show success animation
      setShowSuccess(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // Track booking creation
      analytics.trackBooking('created', {
        bookingId: result.booking.id,
        classId: classItem.id,
        className: classItem.name,
      });

      // Navigate after animation
      setTimeout(() => {
        setShowSuccess(false);
        navigate.toBookingConfirmation(classItem.id, result.booking.id);
      }, 2000);
    } catch (error: any) {
      // Track booking error
      analytics.trackError(error, {
        screenName: 'Book',
        action: 'quick_book',
      });
    }
  };

  const renderClassCard = ({ item: classItem }: { item: ClassType }) => {
    const spotsLeft = classItem.capacity - classItem.booked;
    const isFull = spotsLeft <= 0;
    const isAlmostFull = spotsLeft <= 3 && spotsLeft > 0;
    const occupancyPercent = (classItem.booked / classItem.capacity) * 100;

    return (
      <Card
        variant="elevated"
        style={styles.classCard}
        onPress={() => navigate.toClassDetail(classItem.id)}
      >
        {/* Class Header */}
        <View style={styles.classHeader}>
          <View style={styles.classTimeSection}>
            <Text style={styles.classTime}>
              {formatTime(classItem.time)}
            </Text>
            <Text style={styles.classDuration}>{classItem.duration} min</Text>
          </View>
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
            size="sm"
          />
        </View>

        {/* Class Name & Type */}
        <View style={styles.classNameSection}>
          <Text style={styles.className}>{classItem.name}</Text>
          <Badge
            label={classItem.type}
            variant="neutral"
            size="sm"
            style={styles.typeBadge}
          />
        </View>

        {/* Instructor */}
        <View style={styles.instructorRow}>
          <Avatar name={classItem.instructor.name} size="sm" />
          <View style={styles.instructorInfo}>
            <Text style={styles.instructorName}>{classItem.instructor.name}</Text>
            {classItem.instructor.rating && (
              <View style={styles.ratingRow}>
                <Star size={12} color={colors.warning.main} fill={colors.warning.main} />
                <Text style={styles.ratingText}>{classItem.instructor.rating.toFixed(1)}</Text>
                <Text style={styles.ratingCount}>({classItem.instructor.totalStudents})</Text>
              </View>
            )}
          </View>
        </View>

        {/* Class Details */}
        <View style={styles.classDetails}>
          <View style={styles.classDetail}>
            <MapPin size={14} color={colors.sage[600]} />
            <Text style={styles.classDetailText}>{classItem.room}</Text>
          </View>
          {classItem.amenities && classItem.amenities.length > 0 && (
            <View style={styles.amenities}>
              {classItem.amenities.slice(0, 2).map((amenity, idx) => (
                <Text key={idx} style={styles.amenityText}>• {amenity}</Text>
              ))}
            </View>
          )}
        </View>

        {/* Capacity & Book */}
        <View style={styles.classFooter}>
          <View style={styles.capacitySection}>
            <View style={styles.capacityBarContainer}>
              <View style={styles.capacityBar}>
                <View
                  style={[
                    styles.capacityFill,
                    { width: `${occupancyPercent}%` },
                    isFull && styles.capacityFull,
                    isAlmostFull && !isFull && styles.capacityWarning,
                  ]}
                />
              </View>
            </View>
            <Text style={[
              styles.capacityText,
              isFull && styles.capacityTextFull,
              isAlmostFull && !isFull && styles.capacityTextWarning,
            ]}>
              {isFull
                ? `Full${classItem.waitlistCount ? ` • ${classItem.waitlistCount} waitlist` : ''}`
                : `${spotsLeft} ${spotsLeft === 1 ? 'spot' : 'spots'} left`}
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.bookButton,
              isFull && styles.bookButtonWaitlist,
              bookClass.isPending && styles.bookButtonDisabled,
            ]}
            onPress={(e) => handleQuickBook(classItem, e)}
            disabled={bookClass.isPending}
          >
            {bookClass.isPending ? (
              <ActivityIndicator size="small" color={colors.text.inverse} />
            ) : (
              <>
                <Text style={styles.bookButtonText}>
                  {isFull ? 'Waitlist' : 'Book Now'}
                </Text>
                <ChevronRight size={16} color={isFull ? colors.text.inverse : colors.sage[600]} />
              </>
            )}
          </TouchableOpacity>
        </View>
      </Card>
    );
  };

  const selectedDayData = days.find(d => d.key === selectedDay);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {showSuccess && (
        <View style={styles.successOverlay}>
          <SuccessAnimation
            message="Booking Confirmed!"
            onComplete={() => setShowSuccess(false)}
            duration={2000}
          />
        </View>
      )}
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Book a Class</Text>
          {selectedDayData && (
            <Text style={styles.subtitle}>
              {selectedDayData.fullDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
              })}
            </Text>
          )}
        </View>
        {activeFilterCount > 0 && (
          <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
            <Filter size={18} color={colors.sage[600]} />
            {activeFilterCount > 0 && (
              <View style={styles.filterBadge}>
                <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>

      {/* Day Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.daySelector}
      >
        {days.map((day) => (
          <TouchableOpacity
            key={day.key}
            style={[
              styles.dayButton,
              selectedDay === day.key && styles.dayButtonActive,
            ]}
            onPress={() => handleDaySelect(day.key)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.dayLabel,
                selectedDay === day.key && styles.dayLabelActive,
              ]}
            >
              {day.label}
            </Text>
            <Text
              style={[
                styles.dayDate,
                selectedDay === day.key && styles.dayDateActive,
              ]}
            >
              {day.date}
            </Text>
            {day.isToday && !(selectedDay === day.key) && (
              <View style={styles.todayDot} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Search Bar */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Search size={18} color={colors.text.muted} />
          <Input
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search classes or instructors..."
            containerStyle={styles.searchInput}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearSearchButton}
            >
              <X size={16} color={colors.text.muted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Advanced Filters Toggle */}
      {activeFilterCount > 0 && (
        <View style={styles.filterInfo}>
          <Text style={styles.filterInfoText}>
            {activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} active
          </Text>
          <TouchableOpacity onPress={() => setShowFilters(!showFilters)}>
            <Text style={styles.showFiltersText}>
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Advanced Filters Panel */}
      {showFilters && (
        <Card style={styles.filtersCard}>
          <View style={styles.filtersHeader}>
            <Text style={styles.filtersTitle}>Advanced Filters</Text>
            <TouchableOpacity onPress={() => setShowFilters(false)}>
              <X size={18} color={colors.text.secondary} />
            </TouchableOpacity>
          </View>

          {/* Time Filter */}
          <View style={styles.filterGroup}>
            <Text style={styles.filterLabel}>Time of Day</Text>
            <View style={styles.filterOptions}>
              {[
                { key: 'morning', label: 'Morning (6AM-12PM)' },
                { key: 'afternoon', label: 'Afternoon (12PM-5PM)' },
                { key: 'evening', label: 'Evening (5PM-10PM)' },
              ].map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.filterOption,
                    filterTime === option.key && styles.filterOptionActive,
                  ]}
                  onPress={() => setFilterTime(filterTime === option.key ? null : option.key)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      filterTime === option.key && styles.filterOptionTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Location Filter */}
          {uniqueLocations.length > 0 && (
            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>Location</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterOptions}>
                  {uniqueLocations.map((location) => (
                    <TouchableOpacity
                      key={location}
                      style={[
                        styles.filterOption,
                        filterLocation === location && styles.filterOptionActive,
                      ]}
                      onPress={() => setFilterLocation(filterLocation === location ? null : location)}
                    >
                      <Text
                        style={[
                          styles.filterOptionText,
                          filterLocation === location && styles.filterOptionTextActive,
                        ]}
                      >
                        {location}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}

          {/* Instructor Filter */}
          {uniqueInstructors.length > 0 && (
            <View style={styles.filterGroup}>
              <Text style={styles.filterLabel}>Instructor</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.filterOptions}>
                  {uniqueInstructors.map((instructor) => (
                    <TouchableOpacity
                      key={instructor}
                      style={[
                        styles.filterOption,
                        filterInstructor === instructor && styles.filterOptionActive,
                      ]}
                      onPress={() => setFilterInstructor(filterInstructor === instructor ? null : instructor)}
                    >
                      <Text
                        style={[
                          styles.filterOptionText,
                          filterInstructor === instructor && styles.filterOptionTextActive,
                        ]}
                      >
                        {instructor}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>
          )}

          <Button
            title="Clear All Filters"
            variant="secondary"
            size="sm"
            onPress={clearFilters}
            style={styles.clearAllFiltersButton}
          />
        </Card>
      )}

      {/* Type Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.typeFilter}
      >
        {CLASS_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeButton,
              selectedType === type && styles.typeButtonActive,
            ]}
            onPress={() => handleTypeSelect(type)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.typeText,
                selectedType === type && styles.typeTextActive,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Results Count */}
      {!isLoading && filteredClasses.length > 0 && (
        <View style={styles.resultsCount}>
          <Text style={styles.resultsCountText}>
            {filteredClasses.length} {filteredClasses.length === 1 ? 'class' : 'classes'} available
          </Text>
        </View>
      )}

      {/* Class List */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          {Array.from({ length: 3 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </View>
      ) : filteredClasses.length > 0 ? (
        <FlatList
          data={filteredClasses}
          renderItem={renderClassCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <AnimatedRefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
            />
          }
        />
      ) : (
        <View style={styles.emptyState}>
          <View style={styles.emptyIconContainer}>
            <Search size={48} color={colors.sand[300]} />
          </View>
          <Text style={styles.emptyTitle}>No classes found</Text>
          <Text style={styles.emptySubtitle}>
            {activeFilterCount > 0
              ? 'Try adjusting your filters or selecting a different day'
              : 'No classes scheduled for this day. Check other dates!'}
          </Text>
          {activeFilterCount > 0 && (
            <TouchableOpacity style={styles.clearAllButton} onPress={clearFilters}>
              <Text style={styles.clearAllText}>Clear all filters</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

// Helper function to format time
function formatTime(time: string): string {
  if (time.includes(':')) {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  }
  return time;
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
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  clearFiltersButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.sage[50],
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  filterBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.terracotta[500],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background.primary,
  },
  filterBadgeText: {
    ...typography.bodyXs,
    color: colors.text.inverse,
    fontSize: 10,
    fontWeight: '600',
  },
  daySelector: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  dayButton: {
    width: 60,
    height: 72,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  dayButtonActive: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
    shadowColor: colors.sage[500],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  dayLabel: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  dayLabelActive: {
    color: colors.sage[100],
    fontWeight: '600',
  },
  dayDate: {
    ...typography.h4,
    color: colors.text.primary,
    fontWeight: '600',
  },
  dayDateActive: {
    color: colors.text.inverse,
  },
  todayDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: colors.terracotta[500],
    marginTop: spacing.xs,
  },
  searchRow: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  searchInput: {
    flex: 1,
    marginBottom: 0,
  },
  clearSearchButton: {
    padding: spacing.xs,
  },
  typeFilter: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  typeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.secondary,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  typeButtonActive: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  typeText: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontWeight: '500',
  },
  typeTextActive: {
    color: colors.text.inverse,
    fontWeight: '600',
  },
  resultsCount: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  resultsCountText: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  classCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
    overflow: 'hidden',
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  classTimeSection: {
    flex: 1,
  },
  classTime: {
    ...typography.h3,
    color: colors.text.primary,
    fontWeight: '600',
  },
  classDuration: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  classNameSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
    flexWrap: 'wrap',
  },
  className: {
    ...typography.h5,
    color: colors.text.primary,
    fontWeight: '600',
    flex: 1,
  },
  typeBadge: {
    alignSelf: 'flex-start',
  },
  instructorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  instructorInfo: {
    flex: 1,
  },
  instructorName: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '500',
    marginBottom: spacing.xs / 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
  },
  ratingText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontWeight: '500',
  },
  ratingCount: {
    ...typography.bodyXs,
    color: colors.text.disabled,
  },
  classDetails: {
    gap: spacing.xs,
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
  amenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  amenityText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontStyle: 'italic',
  },
  classFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    paddingTop: spacing.md,
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  capacitySection: {
    flex: 1,
  },
  capacityBarContainer: {
    marginBottom: spacing.xs,
  },
  capacityBar: {
    height: 6,
    backgroundColor: colors.sand[200],
    borderRadius: 3,
    overflow: 'hidden',
  },
  capacityFill: {
    height: '100%',
    backgroundColor: colors.sage[500],
    borderRadius: 3,
  },
  capacityFull: {
    backgroundColor: colors.error.main,
  },
  capacityWarning: {
    backgroundColor: colors.warning.main,
  },
  capacityText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    fontWeight: '500',
  },
  capacityTextFull: {
    color: colors.error.main,
    fontWeight: '600',
  },
  capacityTextWarning: {
    color: colors.warning.main,
    fontWeight: '600',
  },
  bookButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.sage[50],
    borderWidth: 1.5,
    borderColor: colors.sage[500],
  },
  bookButtonWaitlist: {
    backgroundColor: colors.warning.light,
    borderColor: colors.warning.main,
  },
  bookButtonDisabled: {
    opacity: 0.6,
  },
  bookButtonText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
    paddingHorizontal: spacing.xl,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.sand[100],
    alignItems: 'center',
    justifyContent: 'center',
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
    marginBottom: spacing.lg,
  },
  clearAllButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.sage[50],
    borderWidth: 1,
    borderColor: colors.sage[300],
  },
  clearAllText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '600',
  },
  filterInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  filterInfoText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  showFiltersText: {
    ...typography.bodyXs,
    color: colors.sage[600],
    fontWeight: '600',
  },
  filtersCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  filtersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  filtersTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  filterGroup: {
    marginBottom: spacing.md,
  },
  filterLabel: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.xs,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  filterOption: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  filterOptionActive: {
    backgroundColor: colors.sage[50],
    borderColor: colors.sage[500],
  },
  filterOptionText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  filterOptionTextActive: {
    color: colors.sage[600],
    fontWeight: '600',
  },
  clearAllFiltersButton: {
    marginTop: spacing.sm,
  },
});
