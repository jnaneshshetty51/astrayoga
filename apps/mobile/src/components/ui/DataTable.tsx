import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { ChevronDown, ChevronUp, ArrowUpDown } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card } from './Card';
import { Badge } from './Badge';

export interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
  width?: number | string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string;
  sortable?: boolean;
  onSort?: (column: keyof T | string, direction: 'asc' | 'desc') => void;
  onRowPress?: (item: T) => void;
  emptyMessage?: string;
  style?: any;
}

type SortState = {
  column: keyof any | string | null;
  direction: 'asc' | 'desc';
};

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  keyExtractor,
  sortable = true,
  onSort,
  onRowPress,
  emptyMessage = 'No data available',
  style,
}: DataTableProps<T>) {
  const [sortState, setSortState] = useState<SortState>({
    column: null,
    direction: 'asc',
  });

  const handleSort = (column: keyof T | string) => {
    if (!sortable) return;

    const newDirection =
      sortState.column === column && sortState.direction === 'asc'
        ? 'desc'
        : 'asc';

    const newSortState: SortState = { column, direction: newDirection };
    setSortState(newSortState);
    onSort?.(column, newDirection);
  };

  const renderCell = (column: Column<T>, row: T) => {
    const value = column.key ? row[column.key as keyof T] : null;

    if (column.render) {
      return column.render(value, row);
    }

    return (
      <Text style={styles.cellText} numberOfLines={1}>
        {value !== null && value !== undefined ? String(value) : '-'}
      </Text>
    );
  };

  const getSortIcon = (column: Column<T>) => {
    if (!sortable || !column.sortable) return null;

    if (sortState.column === column.key) {
      return sortState.direction === 'asc' ? (
        <ChevronUp size={16} color={colors.sage[600]} />
      ) : (
        <ChevronDown size={16} color={colors.sage[600]} />
      );
    }

    return <ArrowUpDown size={16} color={colors.text.disabled} />;
  };

  if (data.length === 0) {
    return (
      <Card style={[styles.container, style]}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>{emptyMessage}</Text>
        </View>
      </Card>
    );
  }

  return (
    <Card style={[styles.container, style]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.table}>
          {/* Header */}
          <View style={styles.header}>
            {columns.map((column, index) => (
              <TouchableOpacity
                key={String(column.key)}
                style={[
                  styles.headerCell,
                  column.width ? { width: column.width as any } : undefined,
                  index === 0 ? styles.firstCell : undefined,
                  index === columns.length - 1 ? styles.lastCell : undefined,
                ]}
                onPress={() => column.sortable && handleSort(column.key)}
                disabled={!sortable || !column.sortable}
              >
                <Text style={styles.headerText}>{column.label}</Text>
                {getSortIcon(column)}
              </TouchableOpacity>
            ))}
          </View>

          {/* Rows */}
          {data.map((row, rowIndex) => (
            <TouchableOpacity
              key={keyExtractor(row)}
              style={[
                styles.row,
                rowIndex % 2 === 0 && styles.rowEven,
                onRowPress && styles.rowPressable,
              ]}
              onPress={() => onRowPress?.(row)}
              disabled={!onRowPress}
            >
              {columns.map((column, colIndex) => (
                <View
                  key={String(column.key)}
                  style={[
                    styles.cell,
                    column.width ? { width: column.width as any } : undefined,
                    colIndex === 0 ? styles.firstCell : undefined,
                    colIndex === columns.length - 1 ? styles.lastCell : undefined,
                  ]}
                >
                  {renderCell(column, row)}
                </View>
              ))}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 0,
    overflow: 'hidden',
  },
  table: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  headerCell: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    minWidth: 100,
    gap: spacing.xs,
  },
  headerText: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '600',
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  rowEven: {
    backgroundColor: colors.background.secondary,
  },
  rowPressable: {
    // Add press feedback
  },
  cell: {
    flex: 1,
    padding: spacing.md,
    minWidth: 100,
    justifyContent: 'center',
  },
  cellText: {
    ...typography.bodySm,
    color: colors.text.primary,
  },
  firstCell: {
    paddingLeft: spacing.lg,
  },
  lastCell: {
    paddingRight: spacing.lg,
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    ...typography.body,
    color: colors.text.secondary,
  },
});

