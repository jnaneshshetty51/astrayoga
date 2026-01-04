import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Alert } from 'react-native';
import { errorReporting } from '../services/errorReporting';

interface ErrorContextType {
  showError: (message: string, title?: string) => void;
  clearError: () => void;
  currentError: string | null;
}

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

interface ErrorProviderProps {
  children: ReactNode;
}

export function ErrorProvider({ children }: ErrorProviderProps) {
  const [currentError, setCurrentError] = useState<string | null>(null);

  const showError = useCallback((message: string, title: string = 'Error') => {
    setCurrentError(message);
    
    // Report to error reporting service
    const error = new Error(message);
    errorReporting.reportError(error, {
      action: 'user_facing_error',
      metadata: { title },
    });

    // Show alert to user
    Alert.alert(title, message, [
      {
        text: 'OK',
        onPress: () => setCurrentError(null),
      },
    ]);
  }, []);

  const clearError = useCallback(() => {
    setCurrentError(null);
  }, []);

  const value: ErrorContextType = {
    showError,
    clearError,
    currentError,
  };

  return <ErrorContext.Provider value={value}>{children}</ErrorContext.Provider>;
}

export function useError(): ErrorContextType {
  const context = useContext(ErrorContext);
  if (context === undefined) {
    throw new Error('useError must be used within an ErrorProvider');
  }
  return context;
}

