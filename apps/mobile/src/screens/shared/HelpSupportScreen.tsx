import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button, Input } from '../../components/ui';
import {
  ChevronRight,
  ChevronDown,
  Phone,
  Mail,
  MessageCircle,
  HelpCircle,
  FileText,
  Shield,
  ExternalLink,
  Send,
  Search,
  CheckCircle,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useCreateSupportTicket } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';

// FAQ data
const FAQ_ITEMS = [
  {
    id: '1',
    question: 'How do I book a class?',
    answer:
      "Go to the 'Book' tab, select your preferred date, browse available classes, and tap 'Book' on the class you want to join. You'll receive a confirmation immediately.",
  },
  {
    id: '2',
    question: 'Can I cancel a booking?',
    answer:
      "Yes! Go to 'My Classes' in the Schedule tab, find your booking, and tap 'Cancel'. Please cancel at least 4 hours before class to avoid any penalty.",
  },
  {
    id: '3',
    question: 'How does the waitlist work?',
    answer:
      "If a class is full, you can join the waitlist. If a spot opens up, you'll be notified and automatically booked. You can leave the waitlist anytime from your schedule.",
  },
  {
    id: '4',
    question: 'How do I renew my membership?',
    answer:
      "Go to the 'Membership' tab and tap 'Renew'. You can choose your plan and complete payment securely through the app.",
  },
  {
    id: '5',
    question: 'What if I miss a class?',
    answer:
      "If you miss a class without canceling, it will be marked as 'Missed' in your attendance history. Frequent no-shows may affect your booking priority.",
  },
  {
    id: '6',
    question: 'How do I change my phone number?',
    answer:
      "Go to Settings > Security > Change Phone Number. You'll need to verify the new number with an OTP.",
  },
];

const CONTACT_OPTIONS = [
  {
    id: 'call',
    title: 'Call Us',
    subtitle: 'Mon-Sat, 8 AM - 8 PM',
    icon: Phone,
    action: () => Linking.openURL('tel:+919876543210'),
  },
  {
    id: 'email',
    title: 'Email Support',
    subtitle: 'support@astrayoga.com',
    icon: Mail,
    action: () => Linking.openURL('mailto:support@astrayoga.com'),
  },
  {
    id: 'chat',
    title: 'Live Chat',
    subtitle: 'Usually replies in 5 min',
    icon: MessageCircle,
    action: () => {}, // Will be handled in component
  },
];

export function HelpSupportScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState<'technical' | 'billing' | 'general' | 'feedback'>('general');
  const [showContactForm, setShowContactForm] = useState(false);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);

  const createTicketMutation = useCreateSupportTicket();

  // Filter FAQ items based on search query
  const filteredFaqItems = useMemo(() => {
    if (!searchQuery.trim()) {
      return FAQ_ITEMS;
    }
    const query = searchQuery.toLowerCase();
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleCreateTicket = async () => {
    if (!subject.trim()) {
      Alert.alert('Error', 'Please enter a subject');
      return;
    }

    if (!message.trim()) {
      Alert.alert('Error', 'Please enter a message');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await createTicketMutation.mutateAsync({
        subject: subject.trim(),
        message: message.trim(),
        category,
        priority: 'medium',
      });

      setTicketSubmitted(true);
      setSubject('');
      setMessage('');
      setShowContactForm(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      setTimeout(() => {
        setTicketSubmitted(false);
      }, 5000);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', error.message || 'Failed to create support ticket. Please try again.');
    }
  };

  const handleLiveChat = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigateToRootStack.toLiveChat();
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Contact Options */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
        </View>

        <View style={styles.contactGrid}>
          {CONTACT_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={styles.contactCard}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                if (option.id === 'chat') {
                  handleLiveChat();
                } else {
                  option.action();
                }
              }}
            >
              <View style={styles.contactIcon}>
                <option.icon size={24} color={colors.sage[600]} />
              </View>
              <Text style={styles.contactTitle}>{option.title}</Text>
              <Text style={styles.contactSubtitle}>{option.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ Section */}
        <View style={styles.sectionHeader}>
          <HelpCircle size={20} color={colors.text.secondary} />
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        </View>

        {/* FAQ Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputWrapper}>
            <Search size={20} color={colors.text.muted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search FAQs..."
              placeholderTextColor={colors.text.muted}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearSearchButton}
              >
                <Text style={styles.clearSearchText}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <Card variant="outlined" style={styles.faqCard}>
          {filteredFaqItems.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>
                No FAQs found matching "{searchQuery}"
              </Text>
            </View>
          ) : (
            filteredFaqItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.faqItem,
                index < FAQ_ITEMS.length - 1 && styles.faqItemBorder,
              ]}
              onPress={() =>
                setExpandedFaq(expandedFaq === item.id ? null : item.id)
              }
            >
              <View style={styles.faqQuestion}>
                <Text style={styles.faqQuestionText}>{item.question}</Text>
                {expandedFaq === item.id ? (
                  <ChevronDown size={20} color={colors.sage[600]} />
                ) : (
                  <ChevronRight size={20} color={colors.text.muted} />
                )}
              </View>
              {expandedFaq === item.id && (
                <Text style={styles.faqAnswer}>{item.answer}</Text>
              )}
            </TouchableOpacity>
            ))
          )}
        </Card>

        {/* Quick Links */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
        </View>

        <Card variant="outlined" style={styles.linksCard}>
          <TouchableOpacity
            style={styles.linkItem}
            onPress={() => Linking.openURL('https://astrayoga.com/terms')}
          >
            <FileText size={20} color={colors.sage[600]} />
            <Text style={styles.linkText}>Terms of Service</Text>
            <ExternalLink size={16} color={colors.text.muted} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.linkItem, styles.linkItemBorder]}
            onPress={() => Linking.openURL('https://astrayoga.com/privacy')}
          >
            <Shield size={20} color={colors.sage[600]} />
            <Text style={styles.linkText}>Privacy Policy</Text>
            <ExternalLink size={16} color={colors.text.muted} />
          </TouchableOpacity>
        </Card>

        {/* Contact Form / Support Ticket */}
        {!showContactForm ? (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Need More Help?</Text>
          </View>
        ) : null}

        {!showContactForm ? (
          <Button
            title="Create Support Ticket"
            variant="outline"
            size="md"
            fullWidth
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setShowContactForm(true);
            }}
            style={styles.createTicketButton}
          />
        ) : (
          <>
            {ticketSubmitted && (
              <Card variant="outlined" style={styles.successCard}>
                <View style={styles.successContent}>
                  <CheckCircle size={24} color={colors.success.main} />
                  <Text style={styles.successText}>
                    Support ticket created successfully! We'll get back to you soon.
                  </Text>
                </View>
              </Card>
            )}

            <Card variant="outlined" style={styles.ticketCard}>
              <TouchableOpacity
                onPress={() => setShowContactForm(false)}
                style={styles.closeButton}
              >
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>

              <Text style={styles.ticketTitle}>Create Support Ticket</Text>

              <Input
                label="Subject"
                placeholder="Brief description of your issue"
                value={subject}
                onChangeText={setSubject}
                containerStyle={styles.ticketInput}
              />

              <View style={styles.categorySection}>
                <Text style={styles.categoryLabel}>Category</Text>
                <View style={styles.categoryOptions}>
                  {(['general', 'technical', 'billing', 'feedback'] as const).map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.categoryButton,
                        category === cat && styles.categoryButtonActive,
                      ]}
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setCategory(cat);
                      }}
                    >
                      <Text
                        style={[
                          styles.categoryButtonText,
                          category === cat && styles.categoryButtonTextActive,
                        ]}
                      >
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <TextInput
                style={styles.ticketMessageInput}
                placeholder="Describe your issue in detail..."
                placeholderTextColor={colors.text.muted}
                multiline
                numberOfLines={6}
                value={message}
                onChangeText={setMessage}
                textAlignVertical="top"
              />

              <Button
                title={
                  createTicketMutation.isPending
                    ? 'Creating Ticket...'
                    : 'Create Ticket'
                }
                variant="primary"
                size="md"
                fullWidth
                loading={createTicketMutation.isPending}
                disabled={createTicketMutation.isPending || !subject.trim() || !message.trim()}
                onPress={handleCreateTicket}
              />
            </Card>
          </>
        )}

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appInfoText}>AstraYoga v1.0.0</Text>
          <Text style={styles.appInfoText}>Made with 🧘 in India</Text>
        </View>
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text.secondary,
  },
  contactGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  contactCard: {
    flex: 1,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.sage[50],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  contactTitle: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  contactSubtitle: {
    ...typography.bodyXs,
    color: colors.text.muted,
    textAlign: 'center',
  },
  faqCard: {
    padding: 0,
    overflow: 'hidden',
  },
  faqItem: {
    padding: spacing.lg,
  },
  faqItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestionText: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
    flex: 1,
    marginRight: spacing.md,
  },
  faqAnswer: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: spacing.md,
    lineHeight: 22,
  },
  linksCard: {
    padding: 0,
    overflow: 'hidden',
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  linkItemBorder: {
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  linkText: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
  searchContainer: {
    marginBottom: spacing.md,
  },
  searchInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.light,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.md,
    ...typography.body,
    color: colors.text.primary,
  },
  clearSearchButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  clearSearchText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  emptyState: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyStateText: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
  },
  createTicketButton: {
    marginBottom: spacing.xl,
  },
  ticketCard: {
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  closeButton: {
    alignSelf: 'flex-end',
    marginBottom: spacing.sm,
  },
  closeButtonText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '500',
  },
  ticketTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  ticketInput: {
    marginBottom: spacing.md,
  },
  categorySection: {
    marginBottom: spacing.lg,
  },
  categoryLabel: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  categoryOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  categoryButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  categoryButtonActive: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  categoryButtonText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  categoryButtonTextActive: {
    color: colors.text.inverse,
    fontWeight: '500',
  },
  ticketMessageInput: {
    backgroundColor: colors.sand[50],
    borderRadius: borderRadius.md,
    padding: spacing.md,
    minHeight: 120,
    ...typography.body,
    color: colors.text.primary,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  successCard: {
    padding: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.success.light,
    borderColor: colors.success.main,
  },
  successContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  successText: {
    ...typography.body,
    color: colors.success.dark,
    flex: 1,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: spacing['2xl'],
  },
  appInfoText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
});

