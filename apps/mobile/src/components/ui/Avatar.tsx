import { View, Text, StyleSheet, ViewStyle, StyleProp, ImageStyle } from 'react-native';
import { OptimizedImage } from './OptimizedImage';
import { colors, borderRadius, typography } from '../../theme';

interface AvatarProps {
  source?: { uri: string } | number;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: StyleProp<ViewStyle>;
}

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
};

const fontSizeMap = {
  sm: 12,
  md: 14,
  lg: 20,
  xl: 28,
};

export function Avatar({ source, name, size = 'md', style }: AvatarProps) {
  const dimension = sizeMap[size];
  const fontSize = fontSizeMap[size];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (source) {
    const imageSource = typeof source === 'object' && 'uri' in source
      ? source.uri
      : typeof source === 'number'
        ? source
        : undefined;

    return (
      <OptimizedImage
        source={imageSource || source}
        style={[
          styles.image as any,
          { width: dimension, height: dimension, borderRadius: dimension / 2 } as any,
          style as any,
        ]}
        contentFit="cover"
        priority="normal"
      />
    );
  }

  return (
    <View
      style={[
        styles.placeholder,
        { width: dimension, height: dimension, borderRadius: dimension / 2 },
        style,
      ]}
    >
      <Text style={[styles.initials, { fontSize }]}>
        {name ? getInitials(name) : '?'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.sand[200],
  },
  placeholder: {
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.button,
    color: colors.sage[700],
  },
});

