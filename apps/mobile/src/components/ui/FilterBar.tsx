import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Filter, X } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Badge } from './Badge';

export interface FilterOption {
  key: string;
  label: string;
  value?: any;
}

export interface FilterBarProps {
  filters: FilterOption[];
  activeFilters: string[];
  onFilterPress: (filterKey: string) => void;
  onClearAll?: () => void;
  showClearAll?: boolean;
  style?: any;
}

export function FilterBar({
  filters,
  activeFilters,
  onFilterPress,
  onClearAll,
  showClearAll = true,
  style,
}: FilterBarProps) {
  const hasActiveFilters = activeFilters.length > 0;

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filters.map((filter) => {
          const isActive = activeFilters.includes(filter.key);
          return (
            <TouchableOpacity
              key={filter.key}
              style={[
                styles.filterChip,
                isActive && styles.filterChipActive,
              ]}
              onPress={() => onFilterPress(filter.key)}
            >
              <Text
                style={[
                  styles.filterText,
                  isActive && styles.filterTextActive,
                ]}
              >
                {filter.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      {showClearAll && hasActiveFilters && (
        <TouchableOpacity
          style={styles.clearAllButton}
          onPress={onClearAll}
        >
          <X size={16} color={colors.sage[600]} />
          <Text style={styles.clearAllText}>Clear</Text>
        </TouchableOpacity>
      )}
      {hasActiveFilters && (
        <Badge variant="sage" size="sm" style={styles.badge}>
          {activeFilters.length}
        </Badge>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  scrollContent: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingRight: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  filterChipActive: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  filterText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.text.inverse,
    fontWeight: '600',
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  clearAllText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
  },
  badge: {
    marginLeft: spacing.xs,
  },
});

