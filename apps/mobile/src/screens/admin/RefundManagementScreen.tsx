import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button, Avatar } from '../../components/ui';
import {
  ArrowLeft,
  Search,
  Filter,
  Check,
  X,
  AlertCircle,
  Clock,
  IndianRupee,
  ChevronRight,
  History,
  FileText,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useRefundRequests, useProcessRefund } from '../../hooks';
import { RefundRequest } from '../../api/types';

export function RefundManagementScreen() {
  const [selectedStatus, setSelectedStatus] = useState<
    RefundRequest['status'] | 'all'
  >('all');
  const [selectedRefund, setSelectedRefund] = useState<RefundRequest | null>(
    null
  );
  const [showProcessModal, setShowProcessModal] = useState(false);
  const [action, setAction] = useState<'approve' | 'reject'>('approve');
  const [notes, setNotes] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [showHistory, setShowHistory] = useState<string | null>(null);

  const params = selectedStatus === 'all' ? undefined : { status: selectedStatus };

  const {
    data: refundsData,
    isLoading,
    isRefetching,
    refetch,
  } = useRefundRequests(params);

  const processRefundMutation = useProcessRefund();

  const refunds = refundsData?.items || [];

  const handleProcessRefund = (refund: RefundRequest, actionType: 'approve' | 'reject') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedRefund(refund);
    setAction(actionType);
    setNotes('');
    setRejectionReason('');
    setShowProcessModal(true);
  };

  const confirmProcess = async () => {
    if (!selectedRefund) return;

    if (action === 'reject' && !rejectionReason.trim()) {
      Alert.alert('Error', 'Please provide a reason for rejection');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    try {
      await processRefundMutation.mutateAsync({
        refundRequestId: selectedRefund.id,
        action,
        notes: notes.trim() || undefined,
        rejectionReason: action === 'reject' ? rejectionReason.trim() : undefined,
      });

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert(
        'Success',
        action === 'approve'
          ? 'Refund approved and processing'
          : 'Refund request rejected',
        [{ text: 'OK', onPress: () => setShowProcessModal(false) }]
      );
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', error.message || 'Failed to process refund');
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getStatusColor = (status: RefundRequest['status']) => {
    switch (status) {
      case 'pending':
        return colors.warning.main;
      case 'approved':
      case 'processing':
        return colors.info.main;
      case 'completed':
        return colors.success.main;
      case 'rejected':
      case 'failed':
        return colors.error.main;
      default:
        return colors.text.muted;
    }
  };

  const getStatusIcon = (status: RefundRequest['status']) => {
    switch (status) {
      case 'pending':
        return Clock;
      case 'approved':
      case 'processing':
        return AlertCircle;
      case 'completed':
        return Check;
      case 'rejected':
      case 'failed':
        return X;
      default:
        return Clock;
    }
  };

  const statusFilterOptions: Array<{ label: string; value: RefundRequest['status'] | 'all' }> = [
    { label: 'All', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Processing', value: 'processing' },
    { label: 'Completed', value: 'completed' },
    { label: 'Rejected', value: 'rejected' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Refund Management</Text>
        <Text style={styles.headerSubtitle}>
          {refunds.length} refund request{refunds.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {/* Status Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterContent}
      >
        {statusFilterOptions.map((option) => (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.filterButton,
              selectedStatus === option.value && styles.filterButtonActive,
            ]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelectedStatus(option.value);
            }}
          >
            <Text
              style={[
                styles.filterButtonText,
                selectedStatus === option.value && styles.filterButtonTextActive,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Refund List */}
      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            tintColor={colors.sage[500]}
          />
        }
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading refund requests...</Text>
          </View>
        ) : refunds.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No refund requests found
              {selectedStatus !== 'all' ? ` for ${selectedStatus} status` : ''}
            </Text>
          </View>
        ) : (
          refunds.map((refund) => {
            const StatusIcon = getStatusIcon(refund.status);
            return (
              <Card key={refund.id} variant="outlined" style={styles.refundCard}>
                <View style={styles.refundHeader}>
                  <View style={styles.refundUserInfo}>
                    <Avatar name={refund.userName} size="md" />
                    <View style={styles.refundUserDetails}>
                      <Text style={styles.userName}>{refund.userName}</Text>
                      <Text style={styles.userEmail}>{refund.userEmail}</Text>
                    </View>
                  </View>
                  <Badge
                    label={refund.status.toUpperCase()}
                    variant={
                      refund.status === 'completed'
                        ? 'success'
                        : refund.status === 'rejected'
                          ? 'error'
                          : 'warning'
                    }
                    size="sm"
                  />
                </View>

                <View style={styles.refundDetails}>
                  <View style={styles.refundDetailRow}>
                    <Text style={styles.detailLabel}>Amount:</Text>
                    <Text style={styles.detailValue}>
                      {formatCurrency(refund.requestedAmount)}
                    </Text>
                  </View>
                  <View style={styles.refundDetailRow}>
                    <Text style={styles.detailLabel}>Payment:</Text>
                    <Text style={styles.detailValue}>
                      {refund.payment.description}
                    </Text>
                  </View>
                  <View style={styles.refundDetailRow}>
                    <Text style={styles.detailLabel}>Reason:</Text>
                    <Text style={styles.detailValue}>{refund.reason}</Text>
                  </View>
                  <View style={styles.refundDetailRow}>
                    <Text style={styles.detailLabel}>Requested:</Text>
                    <Text style={styles.detailValue}>
                      {formatDate(refund.requestedAt)}
                    </Text>
                  </View>
                </View>

                {refund.status === 'pending' && (
                  <View style={styles.refundActions}>
                    <Button
                      title="Reject"
                      variant="outline"
                      size="sm"
                      onPress={() => handleProcessRefund(refund, 'reject')}
                      style={styles.rejectButton}
                    />
                    <Button
                      title="Approve"
                      variant="primary"
                      size="sm"
                      onPress={() => handleProcessRefund(refund, 'approve')}
                    />
                  </View>
                )}

                {refund.status === 'rejected' && refund.rejectionReason && (
                  <View style={styles.rejectionNote}>
                    <Text style={styles.rejectionLabel}>Rejection Reason:</Text>
                    <Text style={styles.rejectionText}>
                      {refund.rejectionReason}
                    </Text>
                  </View>
                )}

                {refund.notes && (
                  <View style={styles.notesContainer}>
                    <Text style={styles.notesLabel}>Notes:</Text>
                    <Text style={styles.notesText}>{refund.notes}</Text>
                  </View>
                )}

                <TouchableOpacity
                  style={styles.historyButton}
                  onPress={() => setShowHistory(showHistory === refund.id ? null : refund.id)}
                >
                  <History size={16} color={colors.sage[600]} />
                  <Text style={styles.historyButtonText}>
                    {showHistory === refund.id ? 'Hide History' : 'View History'}
                  </Text>
                </TouchableOpacity>

                {showHistory === refund.id && (
                  <View style={styles.historyContent}>
                    {[
                      { status: 'Requested', date: refund.requestedAt, note: 'Initial request submitted' },
                      refund.status !== 'pending' && {
                        status: refund.status === 'approved' ? 'Approved' : 'Rejected',
                        date: new Date().toISOString(),
                        note: refund.status === 'rejected' ? refund.rejectionReason : 'Review completed'
                      },
                    ].filter(Boolean).map((step: any, i) => (
                      <View key={i} style={styles.historyItem}>
                        <View style={styles.historyTimeline}>
                          <View style={styles.historyDot} />
                          {i < 1 && <View style={styles.historyLine} />}
                        </View>
                        <View style={styles.historyDetails}>
                          <View style={styles.historyHeader}>
                            <Text style={styles.historyStep}>{step.status}</Text>
                            <Text style={styles.historyDate}>{formatDate(step.date)}</Text>
                          </View>
                          <Text style={styles.historyNote}>{step.note}</Text>
                        </View>
                      </View>
                    ))}
                  </View>
                )}
              </Card>
            );
          })
        )}
      </ScrollView>

      {/* Process Refund Modal */}
      <Modal
        visible={showProcessModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowProcessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {action === 'approve' ? 'Approve Refund' : 'Reject Refund'}
              </Text>
              <TouchableOpacity
                onPress={() => setShowProcessModal(false)}
                style={styles.modalCloseButton}
              >
                <X size={24} color={colors.text.primary} />
              </TouchableOpacity>
            </View>

            {selectedRefund && (
              <ScrollView style={styles.modalScrollView}>
                <View style={styles.modalRefundInfo}>
                  <Text style={styles.modalInfoLabel}>User:</Text>
                  <Text style={styles.modalInfoValue}>
                    {selectedRefund.userName}
                  </Text>
                </View>
                <View style={styles.modalRefundInfo}>
                  <Text style={styles.modalInfoLabel}>Amount:</Text>
                  <Text style={styles.modalInfoValue}>
                    {formatCurrency(selectedRefund.requestedAmount)}
                  </Text>
                </View>
                <View style={styles.modalRefundInfo}>
                  <Text style={styles.modalInfoLabel}>Reason:</Text>
                  <Text style={styles.modalInfoValue}>
                    {selectedRefund.reason}
                  </Text>
                </View>

                {action === 'reject' && (
                  <View style={styles.modalInputContainer}>
                    <Text style={styles.modalInputLabel}>
                      Rejection Reason *
                    </Text>
                    <TextInput
                      style={styles.modalInput}
                      placeholder="Explain why this refund is being rejected..."
                      placeholderTextColor={colors.text.muted}
                      multiline
                      numberOfLines={3}
                      value={rejectionReason}
                      onChangeText={setRejectionReason}
                      textAlignVertical="top"
                    />
                  </View>
                )}

                <View style={styles.modalInputContainer}>
                  <Text style={styles.modalInputLabel}>
                    Notes (Optional)
                  </Text>
                  <TextInput
                    style={styles.modalInput}
                    placeholder="Add any additional notes..."
                    placeholderTextColor={colors.text.muted}
                    multiline
                    numberOfLines={3}
                    value={notes}
                    onChangeText={setNotes}
                    textAlignVertical="top"
                  />
                </View>
              </ScrollView>
            )}

            <View style={styles.modalActions}>
              <Button
                title="Cancel"
                variant="ghost"
                size="md"
                onPress={() => setShowProcessModal(false)}
                style={styles.modalCancelButton}
              />
              <Button
                title={
                  processRefundMutation.isPending
                    ? 'Processing...'
                    : action === 'approve'
                      ? 'Approve Refund'
                      : 'Reject Refund'
                }
                variant={action === 'approve' ? 'primary' : 'danger'}
                size="md"
                loading={processRefundMutation.isPending}
                disabled={
                  processRefundMutation.isPending ||
                  (action === 'reject' && !rejectionReason.trim())
                }
                onPress={confirmProcess}
                style={styles.modalConfirmButton}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    padding: spacing.lg,
    backgroundColor: colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  headerTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  filterContainer: {
    maxHeight: 60,
    backgroundColor: colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  filterContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.primary,
    borderWidth: 1,
    borderColor: colors.border.light,
    marginRight: spacing.sm,
  },
  filterButtonActive: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  filterButtonText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: colors.text.inverse,
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing['3xl'],
  },
  emptyText: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
  },
  refundCard: {
    marginBottom: spacing.md,
    padding: spacing.lg,
  },
  refundHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  refundUserInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  refundUserDetails: {
    marginLeft: spacing.md,
    flex: 1,
  },
  userName: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs / 2,
  },
  userEmail: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  refundDetails: {
    marginBottom: spacing.md,
  },
  refundDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  detailValue: {
    ...typography.bodySm,
    color: colors.text.primary,
    flex: 2,
    textAlign: 'right',
    fontWeight: '500',
  },
  refundActions: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  rejectButton: {
    flex: 1,
  },
  rejectionNote: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.error.light,
    borderRadius: borderRadius.md,
  },
  rejectionLabel: {
    ...typography.labelSm,
    color: colors.error.dark,
    marginBottom: spacing.xs,
  },
  rejectionText: {
    ...typography.bodySm,
    color: colors.error.dark,
  },
  notesContainer: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.sage[50],
    borderRadius: borderRadius.md,
  },
  notesLabel: {
    ...typography.labelSm,
    color: colors.sage[700],
    marginBottom: spacing.xs,
  },
  notesText: {
    ...typography.bodySm,
    color: colors.sage[600],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  modalTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  modalCloseButton: {
    padding: spacing.xs,
  },
  modalScrollView: {
    maxHeight: 500,
    padding: spacing.lg,
  },
  modalRefundInfo: {
    marginBottom: spacing.md,
  },
  modalInfoLabel: {
    ...typography.labelSm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  modalInfoValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  modalInputContainer: {
    marginTop: spacing.md,
  },
  modalInputLabel: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  modalInput: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    minHeight: 80,
    ...typography.body,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  modalActions: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  modalCancelButton: {
    flex: 1,
  },
  modalConfirmButton: {
    flex: 1,
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  historyButtonText: {
    ...typography.labelSm,
    color: colors.sage[600],
    fontWeight: '700',
  },
  historyContent: {
    marginTop: spacing.md,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  historyItem: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  historyTimeline: {
    alignItems: 'center',
    width: 12,
  },
  historyDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.sage[500],
    zIndex: 1,
  },
  historyLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border.default,
    marginVertical: -2,
  },
  historyDetails: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  historyStep: {
    ...typography.bodySm,
    fontWeight: '700',
    color: colors.text.primary,
  },
  historyDate: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  historyNote: {
    ...typography.bodyXs,
    color: colors.text.secondary,
  },
});

