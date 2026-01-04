import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge } from '../../components/ui';
import {
  CreditCard,
  Calendar,
  Download,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Clock,
  Filter,
  X,
} from 'lucide-react-native';
import { usePaymentHistory } from '../../hooks';
import { Payment } from '../../api/types';
import * as Haptics from 'expo-haptics';

type FilterType = 'all' | 'paid' | 'pending' | 'failed';
type PaymentTypeFilter = 'all' | 'membership' | 'class' | 'dropin';

export function PaymentHistoryScreen() {
  const [statusFilter, setStatusFilter] = useState<FilterType>('all');
  const [typeFilter, setTypeFilter] = useState<PaymentTypeFilter>('all');
  const [expandedPayment, setExpandedPayment] = useState<string | null>(null);

  // Fetch payments from API
  const {
    data: paymentsData,
    isLoading,
    isRefetching,
    refetch,
  } = usePaymentHistory();

  const payments = paymentsData || [];

  // Format currency
  const formatCurrency = (amount: number): string => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  // Format date
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Calculate summary from real data
  const summary = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const thisYearStart = new Date(`${currentYear}-01-01`);
    
    const allPayments = payments.filter(
      (p) => p.status === 'completed' || p.status === 'paid'
    );
    
    const totalSpent = allPayments.reduce((sum, p) => sum + p.amount, 0);
    
    const thisYearPayments = allPayments.filter((p) => {
      const paymentDate = new Date(p.createdAt);
      return paymentDate >= thisYearStart;
    });
    
    const thisYear = thisYearPayments.reduce((sum, p) => sum + p.amount, 0);
    
    const pendingAmount = payments
      .filter((p) => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0);

    return {
      totalSpent,
      thisYear,
      pendingAmount,
    };
  }, [payments]);

  // Filter payments
  const filteredPayments = useMemo(() => {
    return payments.filter((payment) => {
      // Status filter
      if (statusFilter === 'paid') {
        if (payment.status !== 'completed' && payment.status !== 'paid') {
          return false;
        }
      } else if (statusFilter === 'pending') {
        if (payment.status !== 'pending') return false;
      } else if (statusFilter === 'failed') {
        if (payment.status !== 'failed') return false;
      }

      // Type filter
      if (typeFilter !== 'all' && payment.type !== typeFilter) {
        return false;
      }

      return true;
    });
  }, [payments, statusFilter, typeFilter]);

  // Active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (statusFilter !== 'all') count++;
    if (typeFilter !== 'all') count++;
    return count;
  }, [statusFilter, typeFilter]);

  const clearFilters = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStatusFilter('all');
    setTypeFilter('all');
  };

  const handleDownloadInvoice = async (payment: Payment) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // TODO: Implement invoice download
    Alert.alert(
      'Download Invoice',
      `Invoice for ${payment.description} will be downloaded.`,
      [{ text: 'OK' }]
    );
  };

  const getStatusBadge = (payment: Payment) => {
    switch (payment.status) {
      case 'completed':
      case 'paid':
        return <Badge label="Paid" variant="success" size="sm" />;
      case 'pending':
        return <Badge label="Pending" variant="warning" size="sm" />;
      case 'failed':
        return <Badge label="Failed" variant="error" size="sm" />;
      case 'refunded':
        return <Badge label="Refunded" variant="info" size="sm" />;
      default:
        return <Badge label={payment.status} variant="neutral" size="sm" />;
    }
  };

  const getPaymentTypeLabel = (type: string) => {
    switch (type) {
      case 'membership':
        return 'Membership';
      case 'class':
        return 'Class';
      case 'dropin':
        return 'Drop-in';
      default:
        return type;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={[colors.sage[500]]}
            tintColor={colors.sage[500]}
          />
        }
      >
        {/* Summary Card */}
        {!isLoading && (
          <Card variant="elevated" style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <CreditCard size={24} color={colors.sage[600]} />
              <Text style={styles.summaryTitle}>Payment Summary</Text>
            </View>

            <View style={styles.summaryGrid}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>
                  {formatCurrency(summary.totalSpent)}
                </Text>
                <Text style={styles.summaryLabel}>Total Spent</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>
                  {formatCurrency(summary.thisYear)}
                </Text>
                <Text style={styles.summaryLabel}>This Year</Text>
              </View>
            </View>

            {summary.pendingAmount > 0 && (
              <View style={styles.pendingAlert}>
                <AlertCircle size={16} color={colors.warning.main} />
                <Text style={styles.pendingText}>
                  {formatCurrency(summary.pendingAmount)} pending
                </Text>
              </View>
            )}
          </Card>
        )}

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <View style={styles.filterRow}>
            <Filter size={18} color={colors.text.muted} />
            <Text style={styles.filterLabel}>Status:</Text>
            {(['all', 'paid', 'pending', 'failed'] as FilterType[]).map((filterType) => (
              <TouchableOpacity
                key={filterType}
                style={[
                  styles.filterButton,
                  statusFilter === filterType && styles.filterButtonActive,
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setStatusFilter(filterType);
                }}
              >
                <Text
                  style={[
                    styles.filterText,
                    statusFilter === filterType && styles.filterTextActive,
                  ]}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.filterRow}>
            <Text style={styles.filterLabel}>Type:</Text>
            {(['all', 'membership', 'class', 'dropin'] as PaymentTypeFilter[]).map((filterType) => (
              <TouchableOpacity
                key={filterType}
                style={[
                  styles.filterButton,
                  typeFilter === filterType && styles.filterButtonActive,
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setTypeFilter(filterType);
                }}
              >
                <Text
                  style={[
                    styles.filterText,
                    typeFilter === filterType && styles.filterTextActive,
                  ]}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeFilterCount > 0 && (
            <TouchableOpacity
              style={styles.clearFiltersButton}
              onPress={clearFilters}
            >
              <X size={14} color={colors.sage[700]} />
              <Text style={styles.clearFiltersText}>
                Clear {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Payment List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Transaction History ({filteredPayments.length})
          </Text>
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading payment history...</Text>
          </View>
        ) : filteredPayments.length > 0 ? (
          filteredPayments.map((payment) => (
            <Card
              key={payment.id}
              variant="outlined"
              style={styles.paymentCard}
              padding={0}
            >
              <TouchableOpacity
                style={styles.paymentMain}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setExpandedPayment(
                    expandedPayment === payment.id ? null : payment.id
                  );
                }}
              >
                <View style={styles.paymentInfo}>
                  <Text style={styles.paymentDescription}>
                    {payment.description}
                  </Text>
                  <View style={styles.paymentMeta}>
                    <Calendar size={12} color={colors.text.muted} />
                    <Text style={styles.paymentDate}>
                      {formatDate(payment.createdAt)}
                    </Text>
                    {payment.type && (
                      <>
                        <Text style={styles.paymentMetaSeparator}>•</Text>
                        <Text style={styles.paymentType}>
                          {getPaymentTypeLabel(payment.type)}
                        </Text>
                      </>
                    )}
                  </View>
                </View>
                <View style={styles.paymentRight}>
                  <Text style={styles.paymentAmount}>
                    {formatCurrency(payment.amount)}
                  </Text>
                  {getStatusBadge(payment)}
                </View>
              </TouchableOpacity>

              {expandedPayment === payment.id && (
                <View style={styles.paymentDetails}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Payment Method</Text>
                    <Text style={styles.detailValue}>
                      {payment.paymentMethod || 'N/A'}
                    </Text>
                  </View>
                  {payment.transactionId && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Transaction ID</Text>
                      <Text style={styles.detailValue}>
                        {payment.transactionId}
                      </Text>
                    </View>
                  )}
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>Payment Type</Text>
                    <Text style={styles.detailValue}>
                      {getPaymentTypeLabel(payment.type)}
                    </Text>
                  </View>
                  {payment.completedAt && (
                    <View style={styles.detailRow}>
                      <Text style={styles.detailLabel}>Completed</Text>
                      <Text style={styles.detailValue}>
                        {formatDate(payment.completedAt)}
                      </Text>
                    </View>
                  )}
                  <TouchableOpacity
                    style={styles.downloadButton}
                    onPress={() => handleDownloadInvoice(payment)}
                  >
                    <Download size={16} color={colors.sage[600]} />
                    <Text style={styles.downloadText}>Download Receipt</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Card>
          ))
        ) : (
          <View style={styles.emptyState}>
            <CreditCard size={48} color={colors.text.muted} />
            <Text style={styles.emptyTitle}>No payments found</Text>
            <Text style={styles.emptySubtitle}>
              {statusFilter !== 'all' || typeFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'No transactions to display'}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  summaryCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  summaryTitle: {
    ...typography.h5,
    color: colors.text.primary,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    ...typography.h3,
    color: colors.text.primary,
  },
  summaryLabel: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  summaryDivider: {
    width: 1,
    height: 50,
    backgroundColor: colors.border.light,
  },
  pendingAlert: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.warning.light,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginTop: spacing.lg,
  },
  pendingText: {
    ...typography.bodySm,
    color: colors.warning.dark,
    fontWeight: '500',
  },
  filtersContainer: {
    marginBottom: spacing.lg,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
    flexWrap: 'wrap',
  },
  filterLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    fontWeight: '500',
    marginRight: spacing.xs,
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.secondary,
  },
  filterButtonActive: {
    backgroundColor: colors.sage[500],
  },
  filterText: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.text.inverse,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text.secondary,
  },
  paymentCard: {
    marginBottom: spacing.sm,
    overflow: 'hidden',
  },
  paymentMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
  },
  paymentInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  paymentDescription: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  paymentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  paymentDate: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  paymentRight: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  paymentAmount: {
    ...typography.h5,
    color: colors.text.primary,
  },
  paymentDetails: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    padding: spacing.lg,
    backgroundColor: colors.sand[50],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailLabel: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  detailValue: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '500',
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.sage[50],
    borderRadius: borderRadius.md,
  },
  downloadText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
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
    marginTop: spacing.sm,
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
  paymentType: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  paymentMetaSeparator: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginHorizontal: spacing.xs,
  },
  clearFiltersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.sage[50],
    borderRadius: borderRadius.full,
    marginTop: spacing.xs,
  },
  clearFiltersText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '500',
  },
});

