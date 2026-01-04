'use client'

import { Card, Button } from '@/components/ui';
import { Download, Printer } from 'lucide-react';
import type { Payment } from '@/lib/api/types';
// Simple date formatting function
const formatDate = (date: Date | string, formatStr: string) => {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (formatStr === 'MMM dd, yyyy') {
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  if (formatStr === 'MMMM yyyy') {
    return d.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
  }
  return d.toLocaleDateString('en-IN');
};

interface InvoiceViewProps {
  payment: Payment;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
}

export function InvoiceView({ payment, userName, userEmail, userPhone }: InvoiceViewProps) {
  const handleDownload = () => {
    // Generate and download invoice PDF
    // This would typically call an API endpoint to generate PDF
    window.print();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card className="print:shadow-none print:border-0">
      <div className="p-6 print:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 print:mb-6">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">AstraYoga</h1>
            <p className="text-body-sm text-text-secondary">Yoga Studio Management</p>
          </div>
          <div className="text-right">
            <p className="text-body-sm text-text-secondary">Invoice</p>
            <p className="text-body font-medium text-text-primary">#{payment.id}</p>
          </div>
        </div>

        {/* Bill To */}
        <div className="grid grid-cols-2 gap-8 mb-8 print:mb-6">
          <div>
            <h3 className="text-body-sm font-medium text-text-secondary mb-2">Bill To:</h3>
            {userName && <p className="text-body text-text-primary">{userName}</p>}
            {userEmail && <p className="text-body-sm text-text-secondary">{userEmail}</p>}
            {userPhone && <p className="text-body-sm text-text-secondary">{userPhone}</p>}
          </div>
          <div className="text-right">
            <h3 className="text-body-sm font-medium text-text-secondary mb-2">Payment Details:</h3>
            <p className="text-body-sm text-text-secondary">
              Date: {formatDate(payment.createdAt, 'MMM dd, yyyy')}
            </p>
            <p className="text-body-sm text-text-secondary">Method: {payment.paymentMethod}</p>
            {payment.transactionId && (
              <p className="text-body-sm text-text-secondary">Txn: {payment.transactionId}</p>
            )}
          </div>
        </div>

        {/* Items */}
        <div className="border-t border-b border-border py-4 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-body font-medium text-text-primary">
                {payment.membershipId ? 'Membership Payment' : 'Payment'}
              </p>
              <p className="text-body-sm text-text-secondary mt-1">
                {formatDate(payment.createdAt, 'MMMM yyyy')}
              </p>
            </div>
            <p className="text-body font-medium text-text-primary">
              ₹{payment.amount.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center mb-8 print:mb-6">
          <p className="text-h3 text-text-primary">Total</p>
          <p className="text-h3 text-text-primary">₹{payment.amount.toLocaleString('en-IN')}</p>
        </div>

        {/* Status */}
        <div className="text-center py-4 border-t border-border">
          <p className="text-body-sm text-text-secondary">
            Status: <span className="font-medium text-text-primary">{payment.status}</span>
          </p>
        </div>

        {/* Actions (hidden in print) */}
        <div className="flex gap-3 mt-6 print:hidden">
          <Button variant="secondary" onClick={handlePrint} icon={Printer}>
            Print
          </Button>
          <Button variant="primary" onClick={handleDownload} icon={Download}>
            Download PDF
          </Button>
        </div>
      </div>
    </Card>
  );
}

