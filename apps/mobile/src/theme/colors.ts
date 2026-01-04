// AstraYoga Mobile - Sage Flow Design System Colors
// Matching the web app design system

export const colors = {
  // Primary Colors
  sage: {
    50: '#F0F4F1',
    100: '#D8E3DB',
    200: '#B5CDB9',
    300: '#8FB596',
    400: '#6A9E73',
    500: '#6B8F71', // Primary Sage Green
    600: '#5A7A60',
    700: '#4A654F',
    800: '#3A503F',
    900: '#2A3B2F',
  },
  
  // Neutral Colors
  sand: {
    50: '#FAF9F6',
    100: '#F4F1EC', // Background
    200: '#E8E4DD',
    300: '#D9D4CA',
    400: '#C9C3B6',
    500: '#BAB4A3',
    600: '#9E9789',
    700: '#7D7869',
    800: '#5C584C',
    900: '#3E3A34', // Warm Charcoal
  },
  
  // Accent Colors
  terracotta: {
    50: '#FBF0ED',
    100: '#F5DCD3',
    200: '#EBBAA9',
    300: '#E19880',
    400: '#D77757',
    500: '#C9775C', // Terracotta
    600: '#B5694E',
    700: '#9A5841',
    800: '#7E4735',
    900: '#633629',
  },
  
  cream: '#FFF8F0',
  
  // Semantic Colors
  success: {
    light: '#E8F5E9',
    main: '#4CAF50',
    dark: '#2E7D32',
  },
  warning: {
    light: '#FFF3E0',
    main: '#FF9800',
    dark: '#E65100',
  },
  error: {
    light: '#FFEBEE',
    main: '#F44336',
    dark: '#C62828',
  },
  info: {
    light: '#E3F2FD',
    main: '#2196F3',
    dark: '#1565C0',
  },
  
  // UI Colors
  background: {
    primary: '#F4F1EC',
    secondary: '#FFFFFF',
    tertiary: '#FAF9F6',
    overlay: 'rgba(62, 58, 52, 0.5)',
  },
  
  text: {
    primary: '#3E3A34',
    secondary: '#5C584C',
    muted: '#7D7869',
    disabled: '#9E9789',
    inverse: '#FFFFFF',
  },
  
  border: {
    light: '#E8E4DD',
    default: '#D9D4CA',
    dark: '#C9C3B6',
  },
};

export type Colors = typeof colors;

