import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { Card, Button } from '../ui';
import {
  Zap,
  Users,
  BarChart3,
  Smartphone,
  Mail,
  Shield,
  Star,
  Check,
  Crown,
  Sparkles,
} from 'lucide-react-native';

interface Addon {
  id: string;
  name: string;
  description: string;
  price: number;
  interval: 'month' | 'year';
  icon: React.ReactNode;
  features: string[];
  popular?: boolean;
  category: 'marketing' | 'operations' | 'analytics' | 'support';
}

const ADDONS: Addon[] = [
  {
    id: 'sms-marketing',
    name: 'SMS Marketing',
    description: 'Send promotional SMS to your clients',
    price: 499,
    interval: 'month',
    icon: <Smartphone size={24} color={colors.primary} />,
    features: [
      '500 SMS per month',
      'Client segmentation',
      'Delivery reports',
      'Bulk sending',
    ],
    category: 'marketing',
  },
  {
    id: 'email-marketing',
    name: 'Email Campaigns',
    description: 'Professional email marketing for your studio',
    price: 699,
    interval: 'month',
    icon: <Mail size={24} color={colors.primary} />,
    features: [
      '1000 emails per month',
      'Email templates',
      'Analytics dashboard',
      'A/B testing',
    ],
    category: 'marketing',
  },
  {
    id: 'advanced-analytics',
    name: 'Advanced Analytics',
    description: 'Deep insights into your business performance',
    price: 899,
    interval: 'month',
    icon: <BarChart3 size={24} color={colors.primary} />,
    features: [
      'Revenue forecasting',
      'Client retention analysis',
      'Peak hours analysis',
      'Custom reports',
    ],
    popular: true,
    category: 'analytics',
  },
  {
    id: 'premium-support',
    name: 'Premium Support',
    description: 'Priority support with dedicated account manager',
    price: 1299,
    interval: 'month',
    icon: <Crown size={24} color={colors.primary} />,
    features: [
      '24/7 priority support',
      'Dedicated account manager',
      'Custom feature requests',
      'Monthly business review',
    ],
    category: 'support',
  },
  {
    id: 'waitlist-automation',
    name: 'Waitlist Automation',
    description: 'Automated waitlist management and notifications',
    price: 399,
    interval: 'month',
    icon: <Zap size={24} color={colors.primary} />,
    features: [
      'Auto waitlist notifications',
      'Smart slot allocation',
      'Client preferences',
      'Cancellation handling',
    ],
    category: 'operations',
  },
  {
    id: 'client-portal',
    name: 'Client Portal',
    description: 'Advanced client self-service portal',
    price: 799,
    interval: 'month',
    icon: <Shield size={24} color={colors.primary} />,
    features: [
      'Online booking system',
      'Class history',
      'Membership management',
      'Payment portal',
    ],
    category: 'operations',
  },
];

export function AddonsMarketplaceScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loadingAddon, setLoadingAddon] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Add-ons', icon: <Sparkles size={16} color={colors.text.primary} /> },
    { id: 'marketing', label: 'Marketing', icon: <Mail size={16} color={colors.text.primary} /> },
    { id: 'operations', label: 'Operations', icon: <Zap size={16} color={colors.text.primary} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={16} color={colors.text.primary} /> },
    { id: 'support', label: 'Support', icon: <Crown size={16} color={colors.text.primary} /> },
  ];

  const filteredAddons = selectedCategory === 'all'
    ? ADDONS
    : ADDONS.filter(addon => addon.category === selectedCategory);

  const handlePurchaseAddon = async (addon: Addon) => {
    setLoadingAddon(addon.id);

    // Simulate API call
    setTimeout(() => {
      Alert.alert(
        'Purchase Successful',
        `${addon.name} has been added to your account. You'll be billed ₹${addon.price}/${addon.interval} starting next month.`,
        [{ text: 'OK' }]
      );
      setLoadingAddon(null);
    }, 1500);
  };

  const renderAddonCard = (addon: Addon) => {
    const isLoading = loadingAddon === addon.id;

    return (
      <Card
        key={addon.id}
        variant={addon.popular ? "elevated" : "outlined"}
        style={[
          styles.addonCard,
          addon.popular && styles.popularCard,
        ]}
      >
        {addon.popular && (
          <View style={styles.popularBadge}>
            <Star size={12} color={colors.background.primary} />
            <Text style={styles.popularText}>Popular</Text>
          </View>
        )}

        <View style={styles.addonHeader}>
          <View style={styles.iconContainer}>
            {addon.icon}
          </View>
          <View style={styles.addonInfo}>
            <Text style={styles.addonName}>{addon.name}</Text>
            <Text style={styles.addonPrice}>
              ₹{addon.price.toLocaleString()}/{addon.interval}
            </Text>
          </View>
        </View>

        <Text style={styles.addonDescription}>{addon.description}</Text>

        <View style={styles.featuresList}>
          {addon.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Check size={14} color={colors.success} />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <Button
          title={isLoading ? 'Adding...' : 'Add to Plan'}
          onPress={() => handlePurchaseAddon(addon)}
          variant={addon.popular ? "primary" : "secondary"}
          size="sm"
          loading={isLoading}
          style={styles.purchaseButton}
        />
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Add-ons Marketplace</Text>
          <Text style={styles.subtitle}>Enhance your studio with premium features</Text>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
          style={styles.categoriesScroll}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              {category.icon}
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.categoryTextActive,
              ]}>
                {category.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Add-ons Grid */}
        <View style={styles.addonsContainer}>
          {filteredAddons.map(renderAddonCard)}
        </View>

        {/* Info Card */}
        <Card variant="outlined" style={styles.infoCard}>
          <Text style={styles.infoTitle}>About Add-ons</Text>
          <Text style={styles.infoText}>
            • Add-ons are billed separately from your main subscription{'\n'}
            • You can cancel add-ons anytime from your account settings{'\n'}
            • All add-ons include a 7-day free trial{'\n'}
            • Contact support for custom enterprise solutions
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  header: {
    marginBottom: spacing['2xl'],
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    color: colors.text.muted,
  },
  categoriesScroll: {
    marginBottom: spacing.xl,
  },
  categoriesContainer: {
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.lg,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: colors.background.primary,
  },
  addonsContainer: {
    gap: spacing.lg,
    marginBottom: spacing['2xl'],
  },
  addonCard: {
    position: 'relative',
    padding: spacing.lg,
  },
  popularCard: {
    borderColor: colors.primary,
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: spacing.sm,
    elevation: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  popularText: {
    ...typography.labelSm,
    color: colors.background.primary,
    fontWeight: '600',
  },
  addonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addonInfo: {
    flex: 1,
  },
  addonName: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  addonPrice: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  addonDescription: {
    ...typography.body,
    color: colors.text.muted,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  featuresList: {
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  featureText: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
  purchaseButton: {
    marginTop: spacing.sm,
  },
  infoCard: {
    marginBottom: spacing.xl,
  },
  infoTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  infoText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    lineHeight: 18,
  },
});
