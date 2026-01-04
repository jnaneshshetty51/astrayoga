import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { MapPin, Plus, MoreVertical } from 'lucide-react-native';
import { useLocations } from '../../hooks/useOrganization';

export function OrgAdminLocationsScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);

  // Fetch locations
  const { data: locationsData, isLoading, refetch } = useLocations();

  // Use real data or fallback to empty array
  const locations = locationsData || [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Locations</Text>
          <Text style={styles.headerSubtitle}>
            Manage your studio locations
          </Text>
        </View>
        <Button
          title="Add"
          variant="primary"
          size="sm"
          icon={<Plus size={20} color={colors.text.inverse} />}
          onPress={() => {
            // TODO: Navigate to add location screen
          }}
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {(locations.length === 0 && !isLoading) ? (
          <Card style={styles.emptyCard}>
            <MapPin size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No locations yet</Text>
            <Text style={styles.emptySubtext}>
              Add your first location to get started
            </Text>
          </Card>
        ) : (
          locations.map((location) => (
            <Card key={location.id} style={styles.locationCard}>
              <View style={styles.locationHeader}>
                <View style={styles.locationIcon}>
                  <MapPin size={24} color={colors.sage[600]} />
                </View>
                <View style={styles.locationInfo}>
                  <Text style={styles.locationName}>{location.name}</Text>
                  <Text style={styles.locationAddress}>{location.address}</Text>
                  <Text style={styles.locationCity}>{location.city}</Text>
                </View>
                <TouchableOpacity>
                  <MoreVertical size={20} color={colors.text.secondary} />
                </TouchableOpacity>
              </View>
              <View style={styles.locationStats}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{location.totalClasses || 0}</Text>
                  <Text style={styles.statLabel}>Classes</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{location.totalClients || 0}</Text>
                  <Text style={styles.statLabel}>Clients</Text>
                </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
    paddingTop: 0,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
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
  },
  locationCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  locationAddress: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  locationCity: {
    ...typography.bodyXs,
    color: colors.text.disabled,
  },
  locationStats: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  stat: {
    alignItems: 'flex-start',
  },
  statValue: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.secondary,
  },
});

