import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Avatar, Badge, Button } from '../../components/ui';
import { FeatureGate } from '../../components';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Users, Search, Check, Trash2, ShieldCheck, X, Plus } from 'lucide-react-native';
import { useOrgClients } from '../../hooks/useOrganization';
import { useBulkActions } from '../../hooks/useAdmin';
import * as Haptics from 'expo-haptics';
import { Alert } from 'react-native';

export function OrgAdminClientsScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const { bulkDelete, bulkUpdateStatus } = useBulkActions();

  // Fetch clients
  const { data: clientsData, isLoading, refetch } = useOrgClients({ search: searchQuery });

  // Use real data or fallback to empty array
  const clients = clientsData || [];

  const filteredClients = clients.filter((client) =>
    searchQuery
      ? client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  const toggleSelectionMode = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsSelectionMode(!isSelectionMode);
    setSelectedClients([]);
  };

  const toggleClientSelection = (clientId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedClients((prev) =>
      prev.includes(clientId)
        ? prev.filter((id) => id !== clientId)
        : [...prev, clientId]
    );
  };

  const handleBulkDelete = () => {
    Alert.alert(
      'Delete Clients',
      `Are you sure you want to delete ${selectedClients.length} selected clients? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            try {
              await bulkDelete.mutateAsync({ type: 'clients', ids: selectedClients });
              setSelectedClients([]);
              setIsSelectionMode(false);
              Alert.alert('Success', 'Selected clients have been deleted.');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to delete clients.');
            }
          },
        },
      ]
    );
  };

  const handleBulkStatusUpdate = () => {
    Alert.alert(
      'Update Status',
      `Move ${selectedClients.length} selected clients to active status?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Update',
          onPress: async () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            try {
              await bulkUpdateStatus.mutateAsync({
                type: 'clients',
                ids: selectedClients,
                status: 'active'
              });
              setSelectedClients([]);
              setIsSelectionMode(false);
              Alert.alert('Success', 'Client statuses updated.');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to update status.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Clients</Text>
          <Text style={styles.headerSubtitle}>
            {filteredClients.length} total clients
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={toggleSelectionMode}
          >
            <Text style={styles.selectButtonText}>
              {isSelectionMode ? 'Cancel' : 'Select'}
            </Text>
          </TouchableOpacity>

          {!isSelectionMode && (
            <FeatureGate
              requiredStatus={['TRIAL_ACTIVE', 'ACTIVE_PAID']}
              feature="adding clients"
              showUpgrade={true}
            >
              <Button
                variant="primary"
                size="sm"
                icon={<Plus size={18} color={colors.text.inverse} />}
                onPress={() => {
                  // TODO: Navigate to add client screen
                }}
                title="Add"
              />
            </FeatureGate>
          )}
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search clients..."
            placeholderTextColor={colors.text.disabled}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {(filteredClients.length === 0 && !isLoading) ? (
          <Card style={styles.emptyCard}>
            <Users size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No clients found</Text>
          </Card>
        ) : (
          filteredClients.map((client) => {
            const isSelected = selectedClients.includes(client.id);
            return (
              <TouchableOpacity
                key={client.id}
                onLongPress={!isSelectionMode ? toggleSelectionMode : undefined}
                onPress={isSelectionMode ? () => toggleClientSelection(client.id) : undefined}
                activeOpacity={0.7}
              >
                <Card style={[styles.clientCard, isSelected && styles.selectedCard] as any}>
                  {isSelectionMode && (
                    <View style={[styles.checkbox, isSelected && styles.checkboxActive] as any}>
                      {isSelected && <Check size={14} color={colors.text.inverse} />}
                    </View>
                  )}
                  <View style={styles.clientHeader}>
                    <Avatar
                      name={client.name}
                      size="lg"
                    />
                    <View style={styles.clientInfo}>
                      <Text style={styles.clientName}>{client.name}</Text>
                      <Text style={styles.clientEmail}>{client.email}</Text>
                      <Text style={styles.clientPhone}>{client.phone}</Text>
                    </View>
                    <Badge
                      label={client.membershipStatus}
                      variant={
                        client.membershipStatus === 'active' ? 'success' : 'neutral'
                      }
                      size="sm"
                    />
                  </View>
                  <View style={styles.clientStats}>
                    <View style={styles.stat}>
                      <Text style={styles.statValue}>{client.totalBookings}</Text>
                      <Text style={styles.statLabel}>Bookings</Text>
                    </View>
                    <View style={styles.stat}>
                      <Text style={styles.statValue}>
                        {new Date(client.lastVisit).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </Text>
                      <Text style={styles.statLabel}>Last Visit</Text>
                    </View>
                  </View>
                </Card>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Bulk Action Bar */}
      {isSelectionMode && selectedClients.length > 0 && (
        <View style={[styles.bulkActionBar, { paddingBottom: insets.bottom + spacing.md }] as any}>
          <Text style={styles.selectionCount}>
            {selectedClients.length} Selected
          </Text>
          <View style={styles.bulkActions}>
            <TouchableOpacity
              style={[styles.bulkActionBtn, styles.statusBtn]}
              onPress={handleBulkStatusUpdate}
            >
              <ShieldCheck size={20} color={colors.text.inverse} />
              <Text style={styles.bulkActionText}>Status</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.bulkActionBtn, styles.deleteBtn]}
              onPress={handleBulkDelete}
            >
              <Trash2 size={20} color={colors.text.inverse} />
              <Text style={styles.bulkActionText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    alignItems: 'center',
    padding: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  selectButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  selectButtonText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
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
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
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
    minHeight: 200,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text.primary,
    marginTop: spacing.md,
  },
  clientCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
    position: 'relative',
  },
  selectedCard: {
    borderColor: colors.sage[500],
    borderWidth: 1,
    backgroundColor: colors.sage[50],
  },
  checkbox: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border.default,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  checkboxActive: {
    backgroundColor: colors.sage[600],
    borderColor: colors.sage[600],
  },
  clientHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  clientInfo: {
    flex: 1,
  },
  clientName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  clientEmail: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  clientPhone: {
    ...typography.bodyXs,
    color: colors.text.disabled,
  },
  clientStats: {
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
  bulkActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  selectionCount: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
  },
  bulkActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bulkActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  statusBtn: {
    backgroundColor: colors.sage[600],
  },
  deleteBtn: {
    backgroundColor: colors.error.main as any,
  },
  bulkActionText: {
    ...typography.buttonSm,
    color: colors.text.inverse,
  },
});

