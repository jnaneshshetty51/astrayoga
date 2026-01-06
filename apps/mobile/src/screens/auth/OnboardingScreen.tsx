import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, typography } from '../../theme';
import { Button } from '../../components/ui';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const ONBOARDING_DATA = [
  {
    id: 1,
    title: 'Manage your yoga studio effortlessly',
    description: 'Streamline operations, track classes, manage clients, and handle payments all in one place.',
    icon: '🏛️',
  },
  {
    id: 2,
    title: 'Grow revenue, not admin work',
    description: 'Focus on teaching while our platform handles scheduling, payments, and customer management.',
    icon: '📈',
  },
  {
    id: 3,
    title: '7-day free trial, cancel anytime',
    description: 'Try AstraYoga risk-free. Start your trial today and experience the difference.',
    icon: '✨',
  },
];

export function OnboardingScreen() {
  const navigation = useNavigation();
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: any) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / SCREEN_WIDTH);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < ONBOARDING_DATA.length - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({
        x: nextIndex * SCREEN_WIDTH,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = () => {
    handleGetStarted();
  };

  const handleSignIn = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    // @ts-ignore
    navigation.navigate('Login');
  };

  const handleGetStarted = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    // @ts-ignore
    navigation.navigate('Welcome');
  };

  const renderDotIndicator = () => {
    return (
      <View style={styles.dotContainer}>
        {ONBOARDING_DATA.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    );
  };

  const renderSlide = (item: typeof ONBOARDING_DATA[0]) => {
    return (
      <View key={item.id} style={styles.slide}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{item.icon}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      {/* Skip button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Main content */}
      <View style={styles.content}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}
        >
          {ONBOARDING_DATA.map(renderSlide)}
        </ScrollView>

        {/* Dot indicators */}
        {renderDotIndicator()}

        {/* Bottom actions */}
        <View style={styles.bottomContainer}>
          <Button
            title={currentIndex === ONBOARDING_DATA.length - 1 ? 'Get Started' : 'Next'}
            onPress={handleNext}
            fullWidth
            size="lg"
            style={styles.primaryButton}
          />

          <TouchableOpacity style={styles.signInContainer} onPress={handleSignIn}>
            <Text style={styles.signInText}>
              Already have an account? <Text style={styles.signInLink}>Sign In</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  skipButton: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.xl,
    zIndex: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  skipText: {
    ...typography.body,
    color: colors.text.muted,
    fontSize: 16,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.sage[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  icon: {
    fontSize: 50,
  },
  textContainer: {
    alignItems: 'center',
    maxWidth: 320,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 32,
  },
  description: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: spacing.md,
  },
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: spacing.xs,
  },
  activeDot: {
    backgroundColor: colors.sage[500],
  },
  inactiveDot: {
    backgroundColor: colors.sage[200],
  },
  bottomContainer: {
    width: '100%',
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing['2xl'],
  },
  primaryButton: {
    marginBottom: spacing.lg,
  },
  signInContainer: {
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  signInText: {
    ...typography.body,
    color: colors.text.muted,
  },
  signInLink: {
    ...typography.body,
    color: colors.sage[600],
    fontWeight: '600',
  },
});
