/**
 * Centralized design tokens for Broker App
 * 
 * These are the DEFAULT theme values used throughout the app.
 * For white-label theming, see src/types/theme.ts and src/theme/defaults.ts
 * 
 * Note: Keep tailwind.config.js in sync with these values.
 */

export const colors = {
  // Configurable brand colors for white-label deployment
  // Default: Luxury real estate aesthetic (navy & gold)
  navy: "#08172a", // Dark backgrounds, primary text on light
  slate: "#1A2332", // Cards/modals on dark screens
  "gold-alpha": "#cda75933", // Chips/selected states
  cream: "#F8F5F2", // Light backgrounds, primary text on dark
  white: "#FFFFFF", // Pure white
  gold: "#cda759", // Primary brand accent
  muted: "#A49E8E", // Secondary text, subtle borders
  gray: "#6B7280", // Secondary text
  blue: "#3B82F6", // Focus states, links
  red: "#EF4444", // Errors, warnings
  "gray-100": "#F3F4F6", // Very light backgrounds
  "gray-200": "#E5E7EB", // Subtle backgrounds
  "gray-300": "#D1D5DB", // Input borders
  "gray-400": "#9CA3AF", // Placeholder text
  "gray-500": "#6B7280", // Secondary text (alias for gray)
  "gray-600": "#4B5563", // Medium dark text
  "gray-800": "#1f2937", // Dark text for hot offer tags
  green: "#25D366", // Verified tags background
  "tag-beige": "#E5D1B8", // General tags background
  black: "#000000", // Pure black, shadows
} as const;

export const fonts = {
  // System fonts for optimal cross-platform performance
  heading: "System", // San Francisco (iOS), Roboto (Android)
  body: "System", // San Francisco (iOS), Roboto (Android)
} as const;

export const spacing = {
  // 8pt scale
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
} as const;

export const radii = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  "2xl": 32,
} as const;

export const textSizes = {
  h1: 32,
  h2: 24,
  h3: 20,
  body: 16,
  caption: 12,
} as const;

export const shadows = {
  // Subtle, soft shadows for premium feel (Android elevation via shadowColor on RN)
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const;

export type Theme = {
  colors: typeof colors;
  fonts: typeof fonts;
  spacing: typeof spacing;
  radii: typeof radii;
  textSizes: typeof textSizes;
  shadows: typeof shadows;
};

export const theme: Theme = {
  colors,
  fonts,
  spacing,
  radii,
  textSizes,
  shadows,
};
