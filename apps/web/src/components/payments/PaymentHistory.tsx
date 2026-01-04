'use client'

import { usePaymentHistory } from '@/hooks/usePayments';
import { Card, CardHeader, Badge } from '@/components/ui';
import { CreditCard, Loader2, Calendar } from 'lucide-react';
// Simple date formatting function (date-fns can be added later if needed)
const formatDate = (date: Date | string, formatStr: string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (formatStr === 'MMM dd, yyyy') {
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  return d.toLocaleDateString('en-IN');
};

export function PaymentHistory() {
  const { data: payments, isLoading, error } = usePaymentHistory();

  if (isLoading) {
    return (
      <Card className="text-center py-12">
        <Loader2 className="h-8 w-8 text-sage animate-spin mx-auto mb-4" />
        <p className="text-body text-text-secondary">Loading payment history...</p>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="text-center py-12">
        <p className="text-body text-status-error">Failed to load payment history</p>
      </Card>
    );
  }

  const paymentsList = Array.isArray(payments) ? payments : payments?.items || [];

  if (paymentsList.length === 0) {
    return (
      <Card className="text-center py-12">
        <CreditCard className="h-12 w-12 text-text-disabled mx-auto mb-4" />
        <p className="text-body text-text-secondary">No payment history found</p>
      </Card>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success" size="sm">Paid</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm">Pending</Badge>;
      case 'failed':
        return <Badge variant="error" size="sm">Failed</Badge>;
      case 'refunded':
        return <Badge variant="neutral" size="sm">Refunded</Badge>;
      default:
        return <Badge variant="neutral" size="sm">{status}</Badge>;
    }
  };

  return (
    <Card padding="none">
      <div className="p-5 border-b border-border">
        <CardHeader title="Payment History" icon={<CreditCard className="h-5 w-5 text-sage-deep" />} />
      </div>
      <div className="divide-y divide-border">
        {paymentsList.map((payment) => (
          <div key={payment.id} className="p-4 flex items-center justify-between hover:bg-sage-tint/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-sage-tint rounded-full flex items-center justify-center">
                <CreditCard className="h-5 w-5 text-sage-deep" />
              </div>
              <div>
                <p className="text-body font-medium text-text-primary">
                  {payment.membershipId ? 'Membership Payment' : 'Payment'}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <Calendar className="h-3 w-3 text-text-secondary" />
                  <p className="text-body-sm text-text-secondary">
                    {formatDate(payment.createdAt, 'MMM dd, yyyy')}
                  </p>
                  <span className="text-text-disabled">•</span>
                  <p className="text-body-sm text-text-secondary">{payment.paymentMethod}</p>
                </div>
                {payment.transactionId && (
                  <p className="text-body-sm text-text-disabled mt-1">
                    Txn: {payment.transactionId}
                  </p>
                )}
              </div>
            </div>
            <div className="text-right">
              <p className="text-body font-medium text-text-primary">
                ₹{payment.amount.toLocaleString('en-IN')}
              </p>
              <div className="mt-1">{getStatusBadge(payment.status)}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

