import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Share,
  Platform,
} from 'react-native';
import { Download, FileText, FileSpreadsheet, CheckCircle } from 'lucide-react-native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Button } from './Button';

export interface ExportOption {
  label: string;
  type: 'csv' | 'pdf';
  onExport: () => Promise<void> | void;
}

export interface ExportButtonProps {
  options?: ExportOption[];
  onExportCSV?: () => Promise<void> | void;
  onExportPDF?: () => Promise<void> | void;
  fileName?: string;
  data?: any[];
  variant?: 'icon' | 'button';
  style?: any;
}

// Simple CSV generator
const generateCSV = (data: any[], headers?: string[]): string => {
  if (!data || data.length === 0) return '';

  const keys = headers || Object.keys(data[0] || {});
  const csvRows: string[] = [];

  // Headers
  csvRows.push(keys.join(','));

  // Data rows
  data.forEach(row => {
    const values = keys.map(key => {
      const value = row[key];
      // Escape commas and quotes
      if (value !== null && value !== undefined) {
        const stringValue = String(value);
        if (stringValue.includes(',') || stringValue.includes('"')) {
          return `"${stringValue.replace(/"/g, '""')}"`;
        }
        return stringValue;
      }
      return '';
    });
    csvRows.push(values.join(','));
  });

  return csvRows.join('\n');
};

export function ExportButton({
  options,
  onExportCSV,
  onExportPDF,
  fileName = 'export',
  data,
  variant = 'button',
  style,
}: ExportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [lastExportType, setLastExportType] = useState<'csv' | 'pdf' | null>(null);

  const handleExportCSV = async () => {
    try {
      setIsExporting(true);

      if (onExportCSV) {
        await onExportCSV();
      } else if (data) {
        const csvContent = generateCSV(data);

        if (Platform.OS === 'web') {
          // Web download - use Share API which works cross-platform
          if (typeof navigator !== 'undefined' && (navigator as any).share) {
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const file = new File([blob], `${fileName}.csv`, { type: 'text/csv' });
            await (navigator as any).share({
              files: [file],
              title: `${fileName}.csv`,
            });
          } else {
            // Fallback for browsers without Share API
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${fileName}.csv`;
            link.click();
            URL.revokeObjectURL(url);
          }
        } else {
          // Mobile share
          await Share.share({
            message: csvContent,
            title: `${fileName}.csv`,
          });
        }
      }

      setLastExportType('csv');
      setTimeout(() => setLastExportType(null), 2000);
      Alert.alert('Success', 'Data exported successfully');
    } catch (error: any) {
      Alert.alert('Export Failed', error.message || 'Failed to export data');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportPDF = async () => {
    try {
      setIsExporting(true);

      if (onExportPDF) {
        await onExportPDF();
      } else {
        Alert.alert('PDF Export', 'PDF export functionality requires additional setup');
      }

      setLastExportType('pdf');
      setTimeout(() => setLastExportType(null), 2000);
    } catch (error: any) {
      Alert.alert('Export Failed', error.message || 'Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const showExportMenu = () => {
    const exportOptions: ExportOption[] = options || [];

    if (!options) {
      if (onExportCSV || data) {
        exportOptions.push({
          label: 'Export as CSV',
          type: 'csv',
          onExport: handleExportCSV,
        });
      }
      if (onExportPDF) {
        exportOptions.push({
          label: 'Export as PDF',
          type: 'pdf',
          onExport: handleExportPDF,
        });
      }
    }

    if (exportOptions.length === 0) {
      Alert.alert('Export', 'No export options available');
      return;
    }

    if (exportOptions.length === 1) {
      // Single option, execute directly
      exportOptions[0].onExport();
      return;
    }

    // Multiple options, show alert
    const buttons: any[] = exportOptions.map(option => ({
      text: option.label,
      onPress: () => option.onExport(),
    }));

    buttons.push({ text: 'Cancel', style: 'cancel' });

    Alert.alert(
      'Export Data',
      'Choose export format:',
      buttons
    );
  };

  if (variant === 'icon') {
    return (
      <TouchableOpacity
        style={[styles.iconButton, style]}
        onPress={showExportMenu}
        disabled={isExporting}
      >
        {lastExportType === 'csv' ? (
          <CheckCircle size={20} color={colors.success.main} />
        ) : lastExportType === 'pdf' ? (
          <CheckCircle size={20} color={colors.success.main} />
        ) : (
          <Download size={20} color={colors.text.secondary} />
        )}
      </TouchableOpacity>
    );
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      title={isExporting ? 'Exporting...' : lastExportType ? 'Exported!' : 'Export'}
      icon={lastExportType ? <CheckCircle size={16} color={colors.text.inverse} /> : <Download size={16} color={colors.text.inverse} />}
      onPress={showExportMenu}
      disabled={isExporting}
      style={style}
    />
  );
}

const styles = StyleSheet.create({
  iconButton: {
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

