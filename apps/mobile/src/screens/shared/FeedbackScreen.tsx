import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button, Avatar } from '../../components/ui';
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  ImagePlus,
  X,
  CheckCircle,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useSubmitFeedback } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';
import { pickAndUploadImage } from '../../services';
import { RootStackParamList } from '../../navigation/types';
import { useScreenTracking, useAnalytics } from '../../hooks';

type RouteProps = RouteProp<RootStackParamList, 'Feedback'>;

const FEEDBACK_TAGS = [
  { id: 'pace', label: 'Great pace' },
  { id: 'instructions', label: 'Clear instructions' },
  { id: 'energy', label: 'Good energy' },
  { id: 'music', label: 'Nice music' },
  { id: 'challenging', label: 'Challenging' },
  { id: 'relaxing', label: 'Relaxing' },
  { id: 'too-fast', label: 'Too fast', negative: true },
  { id: 'too-slow', label: 'Too slow', negative: true },
  { id: 'crowded', label: 'Too crowded', negative: true },
];

export function FeedbackScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const navigation = useNavigation();
  const route = useRoute<RouteProps>();
  const { classId } = route.params || {};

  // Track screen view
  useScreenTracking('Feedback', 'FeedbackScreen');
  const analytics = useAnalytics();

  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(null);
  const [images, setImages] = useState<string[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const submitFeedbackMutation = useSubmitFeedback();

  const handleRating = (value: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRating(value);
  };

  const toggleTag = (tagId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedTags((prev) =>
      prev.includes(tagId)
        ? prev.filter((t) => t !== tagId)
        : [...prev, tagId]
    );
  };

  const handleAddImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (images.length >= 3) {
      Alert.alert('Limit Reached', 'You can add up to 3 images');
      return;
    }

    try {
      setUploadingImages(true);
      const result = await pickAndUploadImage('library');
      if (result) {
        setImages((prev) => [...prev, result.url]);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to upload image');
    } finally {
      setUploadingImages(false);
    }
  };

  const handleRemoveImage = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (rating === 0) {
      Alert.alert('Rating Required', 'Please select a star rating');
      return;
    }

    if (wouldRecommend === null) {
      Alert.alert('Recommendation Required', 'Please indicate if you would recommend this class');
      return;
    }

    if (!classId) {
      Alert.alert('Error', 'Class information is missing');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await submitFeedbackMutation.mutateAsync({
        classId,
        rating,
        tags: selectedTags,
        wouldRecommend,
        comment: comment.trim() || undefined,
        images: images.length > 0 ? images : undefined,
      });

      // Track feedback submission
      if (classId && wouldRecommend !== null) {
        analytics.trackFeedback({
          classId,
          rating,
          wouldRecommend,
        });
      }

      setSubmitted(true);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

      // Track error
      analytics.trackError(error, {
        screenName: 'Feedback',
        action: 'submit_feedback',
      });

      Alert.alert('Error', error.message || 'Failed to submit feedback. Please try again.');
    }
  };

  const handleDone = () => {
    navigation.goBack();
  };

  // Show success screen after submission
  if (submitted) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.successContainer}>
          <CheckCircle size={80} color={colors.success.main} strokeWidth={1.5} />
          <Text style={styles.successTitle}>Thank You! 🙏</Text>
          <Text style={styles.successMessage}>
            Your feedback helps us improve and helps other yogis find great classes.
          </Text>
          <Button
            title="Done"
            variant="primary"
            size="lg"
            fullWidth
            onPress={handleDone}
            style={styles.doneButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Note: Class info would be loaded from API if classId is provided */}

        {/* Star Rating */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How was your class?</Text>
          <View style={styles.starsContainer}>
            {[1, 2, 3, 4, 5].map((value) => (
              <TouchableOpacity
                key={value}
                onPress={() => handleRating(value)}
                style={styles.starButton}
              >
                <Star
                  size={40}
                  color={value <= rating ? colors.warning.main : colors.sand[300]}
                  fill={value <= rating ? colors.warning.main : 'none'}
                />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.ratingLabel}>
            {rating === 0
              ? 'Tap to rate'
              : rating === 1
                ? 'Poor'
                : rating === 2
                  ? 'Fair'
                  : rating === 3
                    ? 'Good'
                    : rating === 4
                      ? 'Great'
                      : 'Excellent!'}
          </Text>
        </View>

        {/* Quick Tags */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What stood out?</Text>
          <Text style={styles.sectionSubtitle}>Select all that apply</Text>
          <View style={styles.tagsContainer}>
            {FEEDBACK_TAGS.map((tag) => (
              <TouchableOpacity
                key={tag.id}
                style={[
                  styles.tag,
                  selectedTags.includes(tag.id) &&
                  (tag.negative ? styles.tagSelectedNegative : styles.tagSelected),
                ]}
                onPress={() => toggleTag(tag.id)}
              >
                <Text
                  style={[
                    styles.tagText,
                    selectedTags.includes(tag.id) &&
                    (tag.negative
                      ? styles.tagTextSelectedNegative
                      : styles.tagTextSelected),
                  ]}
                >
                  {tag.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Would Recommend */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Would you recommend this class?</Text>
          <View style={styles.recommendContainer}>
            <TouchableOpacity
              style={[
                styles.recommendButton,
                wouldRecommend === true && styles.recommendButtonYes,
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setWouldRecommend(true);
              }}
            >
              <ThumbsUp
                size={24}
                color={
                  wouldRecommend === true
                    ? colors.text.inverse
                    : colors.success.main
                }
              />
              <Text
                style={[
                  styles.recommendText,
                  wouldRecommend === true && styles.recommendTextSelected,
                ]}
              >
                Yes
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.recommendButton,
                wouldRecommend === false && styles.recommendButtonNo,
              ]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setWouldRecommend(false);
              }}
            >
              <ThumbsDown
                size={24}
                color={
                  wouldRecommend === false
                    ? colors.text.inverse
                    : colors.error.main
                }
              />
              <Text
                style={[
                  styles.recommendText,
                  wouldRecommend === false && styles.recommendTextSelected,
                ]}
              >
                No
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Comment */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Comments (Optional)</Text>
          <TextInput
            style={styles.commentInput}
            placeholder="Share more details about your experience..."
            placeholderTextColor={colors.text.muted}
            multiline
            numberOfLines={4}
            value={comment}
            onChangeText={setComment}
            textAlignVertical="top"
          />
        </View>

        {/* Image Upload */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Photos (Optional)</Text>
          <Text style={styles.sectionSubtitle}>Share photos of your experience (up to 3)</Text>

          <View style={styles.imagesContainer}>
            {images.map((uri, index) => (
              <View key={index} style={styles.imageWrapper}>
                <Image source={{ uri }} style={styles.uploadedImage} />
                <TouchableOpacity
                  style={styles.removeImageButton}
                  onPress={() => handleRemoveImage(index)}
                >
                  <X size={16} color={colors.text.inverse} />
                </TouchableOpacity>
              </View>
            ))}

            {images.length < 3 && (
              <TouchableOpacity
                style={[
                  styles.addImageButton,
                  uploadingImages && styles.addImageButtonDisabled,
                ]}
                onPress={handleAddImage}
                disabled={uploadingImages}
              >
                {uploadingImages ? (
                  <ActivityIndicator size="small" color={colors.sage[600]} />
                ) : (
                  <>
                    <ImagePlus size={24} color={colors.sage[600]} />
                    <Text style={styles.addImageText}>Add Photo</Text>
                  </>
                )}
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Privacy Note */}
        <View style={styles.privacyNote}>
          <Text style={styles.privacyText}>
            Your feedback is anonymous and helps instructors improve their
            classes.
          </Text>
        </View>
      </ScrollView>

      {/* Submit Button */}
      <View style={styles.bottomCTA}>
        <Button
          title={
            submitFeedbackMutation.isPending
              ? 'Submitting...'
              : 'Submit Feedback'
          }
          variant="primary"
          size="lg"
          fullWidth
          loading={submitFeedbackMutation.isPending}
          disabled={submitFeedbackMutation.isPending || uploadingImages}
          onPress={handleSubmit}
        />
      </View>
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
    paddingBottom: spacing['2xl'],
  },
  classCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  classInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  classDetails: {
    marginLeft: spacing.md,
  },
  className: {
    ...typography.h5,
    color: colors.text.primary,
  },
  classInstructor: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  classDate: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginBottom: spacing.md,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginVertical: spacing.lg,
  },
  starButton: {
    padding: spacing.xs,
  },
  ratingLabel: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.secondary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  tagSelected: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  tagSelectedNegative: {
    backgroundColor: colors.terracotta[500],
    borderColor: colors.terracotta[500],
  },
  tagText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  tagTextSelected: {
    color: colors.text.inverse,
  },
  tagTextSelectedNegative: {
    color: colors.text.inverse,
  },
  recommendContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  recommendButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  recommendButtonYes: {
    backgroundColor: colors.success.main,
    borderColor: colors.success.main,
  },
  recommendButtonNo: {
    backgroundColor: colors.error.main,
    borderColor: colors.error.main,
  },
  recommendText: {
    ...typography.button,
    color: colors.text.secondary,
  },
  recommendTextSelected: {
    color: colors.text.inverse,
  },
  commentInput: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    minHeight: 120,
    ...typography.body,
    color: colors.text.primary,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  privacyNote: {
    backgroundColor: colors.sage[50],
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginTop: spacing.md,
  },
  privacyText: {
    ...typography.bodyXs,
    color: colors.sage[700],
    textAlign: 'center',
  },
  bottomCTA: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    backgroundColor: colors.background.secondary,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  successTitle: {
    ...typography.h2,
    color: colors.text.primary,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  successMessage: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing['2xl'],
    lineHeight: 24,
  },
  doneButton: {
    width: '100%',
  },
  imagesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  imageWrapper: {
    position: 'relative',
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  uploadedImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeImageButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.error.main,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addImageButton: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.border.default,
    borderStyle: 'dashed',
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  addImageButtonDisabled: {
    opacity: 0.5,
  },
  addImageText: {
    ...typography.bodyXs,
    color: colors.sage[600],
    fontWeight: '500',
  },
});

