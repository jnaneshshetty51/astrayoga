import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthStackParamList } from './types';
import { OnboardingScreen } from '../screens/auth/OnboardingScreen';
import { WelcomeScreen } from '../screens/auth/WelcomeScreen';
import { SignupScreen } from '../screens/auth/SignupScreen';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { OtpVerifyScreen } from '../screens/auth/OtpVerifyScreen';
import { TrialIntroScreen } from '../screens/shared/TrialIntroScreen';
import { TrialPlanSelectionScreen } from '../screens/shared/TrialPlanSelectionScreen';
import { MandateAuthorizationScreen } from '../screens/shared/MandateAuthorizationScreen';
import { TrialStartedScreen } from '../screens/shared/TrialStartedScreen';
import { SubscriptionManagementScreen } from '../screens/shared/SubscriptionManagementScreen';
import { SubscriptionSuccessScreen } from '../screens/shared/SubscriptionSuccessScreen';
import { CommissionWithdrawalScreen } from '../screens/shared/CommissionWithdrawalScreen';
import { AddonsMarketplaceScreen } from '../screens/shared/AddonsMarketplaceScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

const ONBOARDING_SEEN_KEY = 'hasSeenOnboarding';

export function AuthNavigator() {
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const seen = await AsyncStorage.getItem(ONBOARDING_SEEN_KEY);
      setHasSeenOnboarding(seen === 'true');
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setHasSeenOnboarding(false);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return null; // Or a loading screen
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {!hasSeenOnboarding ? (
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      ) : (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="OtpVerify" component={OtpVerifyScreen} />
          <Stack.Screen name="TrialIntro" component={TrialIntroScreen} />
          <Stack.Screen name="TrialPlanSelection" component={TrialPlanSelectionScreen} />
          <Stack.Screen name="MandateAuthorization" component={MandateAuthorizationScreen} />
          <Stack.Screen name="TrialStarted" component={TrialStartedScreen} />
          <Stack.Screen name="SubscriptionManagement" component={SubscriptionManagementScreen} />
          <Stack.Screen name="SubscriptionSuccess" component={SubscriptionSuccessScreen} />
          <Stack.Screen name="CommissionWithdrawal" component={CommissionWithdrawalScreen} />
          <Stack.Screen name="AddonsMarketplace" component={AddonsMarketplaceScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

