/**
 * Default Theme & Agency Settings for Broker App
 *
 * Following industry best practices from Shopify, WordPress, and Webflow.
 * These defaults use a professional luxury real estate aesthetic.
 *
 * NOTE: This file defines the STRUCTURE for future database-driven theming.
 * Current components still use src/theme/tokens.ts (Phase 1).
 * This will be used by ThemeProvider in Phase 2.
 */

import type {
  AgencyTheme,
  AgencySettings,
  ColorPalette,
  SemanticColors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Motion,
  ThemePreset,
} from "@/src/types/theme";

/**
 * Base color palette (raw color values)
 * These are the foundation colors that semantic tokens reference
 */
const DEFAULT_PALETTE: ColorPalette = {
  // Brand colors (gold & navy luxury aesthetic)
  brand: {
    primary: "#cda759", // Gold - main brand color
    secondary: "#08172a", // Navy - dark background
    accent: "#cda759", // Gold accent (same as primary)
  },

  // Neutral colors (Tailwind-inspired scale)
  neutral: {
    50: "#F8F5F2", // Cream - lightest
    100: "#F3F4F6", // Very light gray
    200: "#E5E7EB", // Light gray
    300: "#D1D5DB", // Medium light gray
    400: "#9CA3AF", // Placeholder gray
    500: "#6B7280", // Secondary text gray
    600: "#4B5563", // Medium dark gray
    700: "#374151", // Dark gray
    800: "#1f2937", // Very dark gray
    900: "#1A2332", // Slate (almost black)
    950: "#08172a", // Navy (darkest)
  },

  // Semantic status colors
  success: "#25D366", // WhatsApp green
  warning: "#F59E0B", // Amber
  error: "#EF4444", // Red
  info: "#3B82F6", // Blue
};

/**
 * Semantic color tokens (following Shopify's approach)
 * These provide meaning and map to the base palette
 */
const DEFAULT_SEMANTIC_COLORS: SemanticColors = {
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
};

/**
 * Typography system (following WordPress theme.json)
 */
const DEFAULT_TYPOGRAPHY: Typography = {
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

  // Letter spacing (optional, can be omitted for defaults)
  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
  },
};

/**
 * Spacing system (8pt grid - Material Design)
 */
const DEFAULT_SPACING: Spacing = {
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
};

/**
 * Border radius system
 */
const DEFAULT_RADIUS: BorderRadius = {
  none: 0, // Sharp corners
  sm: 4, // Slightly rounded
  base: 8, // Standard rounded
  md: 12, // Medium rounded
  lg: 16, // Large rounded
  xl: 24, // Extra large rounded
  "2xl": 32, // Very large rounded
  full: 9999, // Perfect circle/pill
};

/**
 * Shadow/elevation system (Material Design inspired)
 */
const DEFAULT_SHADOWS: Shadows = {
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
};

/**
 * Motion/animation system (Framer Motion inspired)
 */
const DEFAULT_MOTION: Motion = {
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
    slow: 500, // Deliberate, important animations
  },
};

/**
 * Complete default theme
 * This is the fallback theme used when database theme is incomplete
 */
export const DEFAULT_THEME: AgencyTheme = {
  // Theme metadata
  version: "1.0",
  mode: "dark",

  // Color system
  colors: {
    palette: DEFAULT_PALETTE,
    semantic: DEFAULT_SEMANTIC_COLORS,
  },

  // Typography system
  typography: DEFAULT_TYPOGRAPHY,

  // Spacing system
  spacing: DEFAULT_SPACING,

  // Border radius
  radius: DEFAULT_RADIUS,

  // Shadows
  shadows: DEFAULT_SHADOWS,

  // Motion/animation
  motion: DEFAULT_MOTION,

  // Component overrides (optional - can be omitted for defaults)
  components: {
    button: {
      borderRadius: 8,
      paddingMultiplier: 1,
      minHeight: 44, // iOS minimum touch target
    },
    card: {
      borderRadius: 12,
      padding: 16,
      shadowLevel: "lg",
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
  },
};

/**
 * Default agency settings
 * This is what gets stored in the database agencies.settings JSONB
 */
export const DEFAULT_SETTINGS: AgencySettings = {
  // Settings version
  version: "1.0",

  // Complete theme
  theme: DEFAULT_THEME,

  // Feature flags (all disabled by default)
  features: {
    // AI features
    ai_assistant: false,
    ai_property_recommendations: false,
    ai_lead_scoring: false,

    // Integration features
    whatsapp_integration: false,
    crm_sync: false,
    portal_sync: false,

    // Analytics features
    advanced_analytics: false,
    custom_reports: false,

    // Premium features
    multi_language: false,
    white_label_branding: false,
    custom_domain: false,
  },

  // Branding
  branding: {
    app_name: "Broker App",
    tagline: "Professional Real Estate Solutions",
    description: "Comprehensive property management and lead tracking platform",
    contact_email: "info@brokerapp.example",
    support_email: "support@brokerapp.example",
  },

  // Business configuration
  business: {
    default_currency: "AED",
    timezone: "Asia/Dubai",
    language: "en",
    supported_languages: ["en", "ar"],
    vat_rate: 5, // UAE VAT
  },
};

/**
 * Example: Premium agency configuration
 * This demonstrates a fully-featured real estate agency
 */
export const EXAMPLE_PREMIUM_AGENCY: AgencySettings = {
  version: "1.0",

  theme: {
    ...DEFAULT_THEME,
    colors: {
      ...DEFAULT_THEME.colors,
      palette: {
        ...DEFAULT_THEME.colors.palette,
        brand: {
          primary: "#D4AF37", // Brighter gold
          secondary: "#0F1419", // Deeper navy
          accent: "#D4AF37",
        },
      },
    },
  },

  features: {
    // All AI features enabled
    ai_assistant: true,
    ai_property_recommendations: true,
    ai_lead_scoring: true,

    // All integrations enabled
    whatsapp_integration: true,
    crm_sync: true,
    portal_sync: true,

    // Premium analytics
    advanced_analytics: true,
    custom_reports: true,

    // White-label features
    multi_language: true,
    white_label_branding: true,
    custom_domain: true,
  },

  branding: {
    app_name: "Elite Properties",
    tagline: "Luxury Real Estate Excellence",
    description: "Dubai's premier luxury property marketplace",
    contact_email: "info@eliteproperties.ae",
    contact_phone: "+971 4 123 4567",
    support_email: "support@eliteproperties.ae",
    website_url: "https://eliteproperties.ae",
    social: {
      instagram: "https://instagram.com/eliteproperties",
      facebook: "https://facebook.com/eliteproperties",
      linkedin: "https://linkedin.com/company/eliteproperties",
    },
    license_number: "BRN-123456", // RERA license
  },

  business: {
    default_currency: "AED",
    timezone: "Asia/Dubai",
    language: "en",
    supported_languages: ["en", "ar", "fa"],
    commission_rate: 2.5,
    vat_rate: 5,
    business_hours: {
      open: "09:00",
      close: "18:00",
      timezone: "Asia/Dubai",
    },
    address: {
      street: "Sheikh Zayed Road",
      city: "Dubai",
      state: "Dubai",
      country: "UAE",
      postal_code: "00000",
    },
  },

  metadata: {
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
};

/**
 * Theme presets for quick setup
 * Following WordPress block themes approach
 */
export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "luxury-dark",
    name: "Luxury Dark",
    description: "Premium navy and gold theme for high-end properties",
    theme: DEFAULT_THEME,
  },
  {
    id: "modern-light",
    name: "Modern Light",
    description: "Clean, minimalist theme with light backgrounds",
    theme: {
      ...DEFAULT_THEME,
      mode: "light",
      colors: {
        ...DEFAULT_THEME.colors,
        semantic: {
          ...DEFAULT_THEME.colors.semantic,
          text: {
            ...DEFAULT_THEME.colors.semantic.text,
            primary: "#08172a", // Dark text on light
            secondary: "#4B5563",
          },
          background: {
            ...DEFAULT_THEME.colors.semantic.background,
            default: "#FFFFFF", // White background
            secondary: "#F8F5F2", // Cream secondary
          },
        },
      },
    },
  },
  {
    id: "corporate-blue",
    name: "Corporate Blue",
    description: "Professional blue theme for corporate agencies",
    theme: {
      ...DEFAULT_THEME,
      colors: {
        ...DEFAULT_THEME.colors,
        palette: {
          ...DEFAULT_THEME.colors.palette,
          brand: {
            primary: "#2563EB", // Corporate blue
            secondary: "#1E3A8A", // Dark blue
            accent: "#3B82F6", // Lighter blue
          },
        },
        semantic: {
          ...DEFAULT_THEME.colors.semantic,
          interactive: {
            default: "#2563EB",
            hovered: "#3B82F6",
            pressed: "#1E40AF",
            disabled: "#6B7280",
          },
        },
      },
    },
  },
];

/**
 * Helper functions for theme manipulation
 */

/**
 * Add opacity to a hex color
 * @param hex - Hex color (e.g., '#cda759')
 * @param opacity - Opacity value 0-1
 * @returns Hex color with alpha (e.g., '#cda75980')
 */
export function withOpacity(hex: string, opacity: number): string {
  const alpha = Math.round(opacity * 255)
    .toString(16)
    .padStart(2, "0");
  return `${hex}${alpha}`;
}

/**
 * Check if theme is dark mode
 * @param theme - Agency theme object
 * @returns True if dark mode
 */
export function isDarkMode(theme: AgencyTheme): boolean {
  return theme.mode === "dark";
}

/**
 * Deep merge two theme objects
 * Partial theme overrides default theme
 * @param partial - Partial theme from database
 * @param defaults - Default theme
 * @returns Complete merged theme
 */
export function mergeWithDefaults(
  partial: Partial<AgencyTheme>,
  defaults: AgencyTheme
): AgencyTheme {
  // Simple deep merge (in production, use lodash.merge or similar)
  return {
    ...defaults,
    ...partial,
    colors: {
      palette: { ...defaults.colors.palette, ...partial.colors?.palette },
      semantic: { ...defaults.colors.semantic, ...partial.colors?.semantic },
    },
    typography: { ...defaults.typography, ...partial.typography },
    spacing: { ...defaults.spacing, ...partial.spacing },
    radius: { ...defaults.radius, ...partial.radius },
    shadows: { ...defaults.shadows, ...partial.shadows },
    motion: { ...defaults.motion, ...partial.motion },
    components: { ...defaults.components, ...partial.components },
  };
}
