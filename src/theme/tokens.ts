/**
 * Centralized design tokens for Broker App
 *
 * PHASE 2: Industry-standard semantic token structure
 * This now matches the structure defined in defaults.ts and theme.ts
 *
 * Components import from here, and in Phase 3 we'll switch to ThemeProvider.
 * For full theme system documentation, see:
 * - Type definitions: src/types/theme.ts
 * - Default values: src/theme/defaults.ts
 * - Architecture: docs/WHITE_LABEL_ARCHITECTURE.md
 *
 * Note: Keep tailwind.config.js in sync with these values.
 */

/**
 * Color system following Shopify's semantic approach
 * - palette: Raw color values (foundation)
 * - semantic: Meaningful tokens that reference palette
 */
export const colors = {
  // Base color palette (raw values)
  palette: {
    // Brand colors
    brand: {
      primary: "#cda759", // Gold - main brand color
      secondary: "#08172a", // Navy - dark background
      accent: "#cda759", // Gold accent (same as primary)
    },

    // Neutral scale (Tailwind-inspired)
    neutral: {
      50: "#F8F5F2", // Cream - lightest
      100: "#F3F4F6", // Very light gray
      200: "#E5E7EB", // Light gray / tag-beige equivalent
      300: "#D1D5DB", // Input borders
      400: "#9CA3AF", // Placeholder text
      500: "#6B7280", // Secondary text gray
      600: "#4B5563", // Medium dark gray
      700: "#374151", // Dark gray
      800: "#1f2937", // Very dark gray (for tags)
      900: "#1A2332", // Slate (almost black)
      950: "#08172a", // Navy (darkest)
    },

    // Status colors
    success: "#25D366", // WhatsApp green
    warning: "#F59E0B", // Amber
    error: "#EF4444", // Red
    info: "#3B82F6", // Blue
  },

  // Semantic color tokens (meaning-based)
  semantic: {
    // Interactive elements (buttons, links, etc.)
    interactive: {
      default: "#cda759", // Gold (primary brand)
      hovered: "#d4af37", // Lighter gold on hover
      pressed: "#b8964f", // Darker gold when pressed
      disabled: "#6B7280", // Gray when disabled
    },

    // Text colors
    text: {
      primary: "#FFFFFF", // White on dark backgrounds
      secondary: "#A49E8E", // Muted text
      disabled: "#6B7280", // Disabled text
      inverse: "#08172a", // Dark text on light backgrounds
      link: "#3B82F6", // Blue for links
      error: "#EF4444", // Red for errors
      success: "#25D366", // Green for success
    },

    // Background colors
    background: {
      default: "#08172a", // Navy - main background
      secondary: "#1A2332", // Slate - alternate background
      tertiary: "#F8F5F2", // Cream - light sections
      inverse: "#FFFFFF", // White - inverse background
    },

    // Surface colors (cards, modals, containers)
    surface: {
      default: "#1A2332", // Slate
      subdued: "#374151", // Darker slate
      hovered: "#4B5563", // Lighter on hover
      pressed: "#1f2937", // Darker when pressed
      selected: "#cda75933", // Gold with alpha
    },

    // Border colors
    border: {
      default: "#4B5563", // Medium gray
      subdued: "#374151", // Subtle border
      hovered: "#6B7280", // Lighter on hover
      focused: "#3B82F6", // Blue for focus (a11y)
      critical: "#EF4444", // Red for errors
    },

    // Icon colors
    icon: {
      default: "#FFFFFF", // White icons
      subdued: "#A49E8E", // Muted icons
      hovered: "#cda759", // Gold on hover
      critical: "#EF4444", // Red for errors
      success: "#25D366", // Green for success
    },

    // Status colors (for badges, tags, alerts)
    status: {
      success: {
        background: "#25D366",
        text: "#FFFFFF",
        border: "#22C55E",
      },
      warning: {
        background: "#F59E0B",
        text: "#FFFFFF",
        border: "#EAB308",
      },
      error: {
        background: "#EF4444",
        text: "#FFFFFF",
        border: "#DC2626",
      },
      info: {
        background: "#3B82F6",
        text: "#FFFFFF",
        border: "#2563EB",
      },
    },
  },
} as const;

/**
 * Typography system (WordPress theme.json pattern)
 */
export const typography = {
  // Font families
  fontFamilies: {
    heading: "System", // San Francisco (iOS), Roboto (Android)
    body: "System", // System fonts for optimal performance
    mono: "monospace", // Monospace for code/numbers
  },

  // Font sizes
  fontSizes: {
    xs: 12, // Caption, fine print
    sm: 14, // Small text, labels
    base: 16, // Body text (default)
    lg: 18, // Emphasized text
    xl: 20, // Small headings
    "2xl": 24, // H3
    "3xl": 30, // H2
    "4xl": 36, // H1
    "5xl": 48, // Display headings
  },

  // Line heights
  lineHeights: {
    tight: 1.25, // Headings
    normal: 1.5, // Body text
    relaxed: 1.75, // Comfortable reading
    loose: 2, // Very spacious
  },

  // Font weights
  fontWeights: {
    normal: 400, // Regular body text
    medium: 500, // Emphasized text
    semibold: 600, // Headings, buttons
    bold: 700, // Strong emphasis
  },

  // Letter spacing
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
} as const;

/**
 * Spacing system (Material Design 8pt grid)
 */
export const spacing = {
  base: 8, // Base unit (8px)
  scale: 1, // Multiplier

  // Spacing values
  0: 0, // No spacing
  1: 4, // 0.5 * base (4px)
  2: 8, // 1 * base (8px)
  3: 12, // 1.5 * base (12px)
  4: 16, // 2 * base (16px)
  5: 20, // 2.5 * base (20px)
  6: 24, // 3 * base (24px)
  8: 32, // 4 * base (32px)
  10: 40, // 5 * base (40px)
  12: 48, // 6 * base (48px)
  16: 64, // 8 * base (64px)
  20: 80, // 10 * base (80px)
  24: 96, // 12 * base (96px)
} as const;

/**
 * Border radius system
 */
export const radius = {
  none: 0, // Sharp corners
  sm: 4, // Slightly rounded
  base: 8, // Standard rounded
  md: 12, // Medium rounded
  lg: 16, // Large rounded
  xl: 24, // Extra large rounded
  "2xl": 32, // Very large rounded
  full: 9999, // Perfect circle/pill
} as const;

/**
 * Shadow/elevation system (Material Design inspired)
 */
export const shadows = {
  none: {
    shadowColor: "transparent",
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  sm: {
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  base: {
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  md: {
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  lg: {
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  xl: {
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  "2xl": {
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
} as const;

/**
 * Motion/animation system (Framer Motion pattern)
 */
export const motion = {
  // Easing curves (CSS cubic-bezier)
  easing: {
    linear: "linear",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    easeOut: "cubic-bezier(0, 0, 0.2, 1)",
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
  },

  // Duration in milliseconds
  duration: {
    fast: 150, // Quick transitions
    normal: 300, // Standard animations
    slow: 500, // Deliberate animations
  },
} as const;

/**
 * Component-specific overrides (Chakra UI pattern)
 */
export const components = {
  button: {
    borderRadius: 8,
    paddingMultiplier: 1,
    minHeight: 44, // iOS minimum touch target
  },
  card: {
    borderRadius: 12,
    padding: 16,
    shadowLevel: "lg" as const,
  },
  chip: {
    borderRadius: 8,
    paddingX: 16,
    paddingY: 8,
  },
  input: {
    borderRadius: 8,
    height: 48,
    fontSize: 16,
  },
  modal: {
    borderRadius: 16,
    maxWidth: 600,
    padding: 24,
  },
} as const;

/**
 * Complete theme export
 * This matches the AgencyTheme interface from src/types/theme.ts
 */
export const theme = {
  version: "1.0" as const,
  mode: "dark" as const,
  colors,
  typography,
  spacing,
  radius,
  shadows,
  motion,
  components,
} as const;
