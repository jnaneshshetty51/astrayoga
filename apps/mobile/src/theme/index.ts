// AstraYoga Mobile - Theme Export
export { colors } from './colors';
export { spacing, borderRadius } from './spacing';
export { typography, fontFamily, fontSize, lineHeight } from './typography';
export { highContrastColors, getAccessibilityColors } from './accessibility';

import { colors } from './colors';
import { spacing, borderRadius } from './spacing';
import { typography, fontFamily } from './typography';

export const theme = {
  colors,
  spacing,
  borderRadius,
  typography,
  fontFamily,
};

export type Theme = typeof theme;

