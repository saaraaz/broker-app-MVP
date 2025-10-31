/**
 * Theme Type Definitions for White-Label Broker App
 *
 * Following industry best practices from Shopify, WordPress, and Webflow:
 * - Semantic color tokens (not just raw values)
 * - Theme versioning for migrations
 * - Preset support (light/dark modes)
 * - Component-level overrides
 * - Type-safe with defaults
 */

/**
 * Theme version for migration compatibility
 * Increment when making breaking changes to theme structure
 */
export type ThemeVersion = '1.0';

/**
 * Theme mode (following Shopify's approach)
 */
export type ThemeMode = 'light' | 'dark';

/**
 * Base color palette (raw color values)
 * These are the foundation colors that semantic tokens reference
 */
export interface ColorPalette {
  // Brand colors
  brand: {
    primary: string;       // Main brand color
    secondary: string;     // Secondary brand color
    accent: string;        // Accent/highlight color
  };

  // Neutral colors (following Tailwind's naming)
  neutral: {
    50: string;   // Lightest
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;  // Darkest
    950: string;  // Extra dark
  };

  // Semantic colors
  success: string;
  warning: string;
  error: string;
  info: string;
}

/**
 * Semantic color tokens (following Shopify's semantic approach)
 * These reference the base palette but provide meaning
 */
export interface SemanticColors {
  // Primary interactive elements
  interactive: {
    default: string;       // Default state
    hovered: string;       // Hover state
    pressed: string;       // Active/pressed state
    disabled: string;      // Disabled state
  };

  // Text colors
  text: {
    primary: string;       // Primary text
    secondary: string;     // Secondary/muted text
    disabled: string;      // Disabled text
    inverse: string;       // Text on colored backgrounds
    link: string;          // Link text
    error: string;         // Error text
    success: string;       // Success text
  };

  // Background colors
  background: {
    default: string;       // Default background
    secondary: string;     // Secondary background
    tertiary: string;      // Tertiary background
    inverse: string;       // Inverse background (for dark mode)
  };

  // Surface colors (for cards, modals, etc.)
  surface: {
    default: string;       // Default surface
    subdued: string;       // Subdued surface
    hovered: string;       // Hovered surface
    pressed: string;       // Pressed surface
    selected: string;      // Selected surface
  };

  // Border colors
  border: {
    default: string;       // Default border
    subdued: string;       // Subdued border
    hovered: string;       // Hovered border
    focused: string;       // Focused border (a11y)
    critical: string;      // Error border
  };

  // Icon colors
  icon: {
    default: string;       // Default icon
    subdued: string;       // Subdued icon
    hovered: string;       // Hovered icon
    critical: string;      // Error icon
    success: string;       // Success icon
  };

  // Status colors (for tags, badges, etc.)
  status: {
    success: {
      background: string;
      text: string;
      border: string;
    };
    warning: {
      background: string;
      text: string;
      border: string;
    };
    error: {
      background: string;
      text: string;
      border: string;
    };
    info: {
      background: string;
      text: string;
      border: string;
    };
  };
}

/**
 * Typography system (following WordPress theme.json approach)
 */
export interface Typography {
  // Font families
  fontFamilies: {
    heading: string;       // Display/heading font
    body: string;          // Body text font
    mono?: string;         // Monospace font (optional)
  };

  // Font sizes (with responsive support)
  fontSizes: {
    xs: number;      // 12px
    sm: number;      // 14px
    base: number;    // 16px (body)
    lg: number;      // 18px
    xl: number;      // 20px
    '2xl': number;   // 24px
    '3xl': number;   // 30px
    '4xl': number;   // 36px
    '5xl': number;   // 48px
  };

  // Line heights
  lineHeights: {
    tight: number;   // 1.25
    normal: number;  // 1.5
    relaxed: number; // 1.75
    loose: number;   // 2
  };

  // Font weights
  fontWeights: {
    normal: number;     // 400
    medium: number;     // 500
    semibold: number;   // 600
    bold: number;       // 700
  };

  // Letter spacing
  letterSpacing?: {
    tight: number;
    normal: number;
    wide: number;
  };
}

/**
 * Spacing system (8pt grid following Material Design)
 */
export interface Spacing {
  base: number;      // 8px base unit
  scale: number;     // Multiplier (default: 1)

  // Spacing values
  0: number;         // 0px
  1: number;         // 4px
  2: number;         // 8px
  3: number;         // 12px
  4: number;         // 16px
  5: number;         // 20px
  6: number;         // 24px
  8: number;         // 32px
  10: number;        // 40px
  12: number;        // 48px
  16: number;        // 64px
  20: number;        // 80px
  24: number;        // 96px
}

/**
 * Border radius system
 */
export interface BorderRadius {
  none: number;      // 0
  sm: number;        // 4px
  base: number;      // 8px
  md: number;        // 12px
  lg: number;        // 16px
  xl: number;        // 24px
  '2xl': number;     // 32px
  full: number;      // 9999px (for pills/circles)
}

/**
 * Shadow/elevation system (Material Design inspired)
 */
export interface Shadows {
  none: object;
  sm: object;        // Subtle shadow
  base: object;      // Default shadow
  md: object;        // Medium shadow
  lg: object;        // Large shadow
  xl: object;        // Extra large shadow
  '2xl': object;     // Maximum shadow
}

/**
 * Animation/motion tokens (following Framer Motion)
 */
export interface Motion {
  // Easing curves
  easing: {
    linear: string;
    easeIn: string;
    easeOut: string;
    easeInOut: string;
  };

  // Duration (in ms)
  duration: {
    fast: number;      // 150ms
    normal: number;    // 300ms
    slow: number;      // 500ms
  };
}

/**
 * Component-specific theme overrides (following Chakra UI approach)
 */
export interface ComponentThemes {
  button?: {
    borderRadius?: number;
    paddingMultiplier?: number;
    minHeight?: number;
  };

  card?: {
    borderRadius?: number;
    padding?: number;
    shadowLevel?: 'none' | 'sm' | 'base' | 'md' | 'lg';
  };

  chip?: {
    borderRadius?: number;
    paddingX?: number;
    paddingY?: number;
  };

  input?: {
    borderRadius?: number;
    height?: number;
    fontSize?: number;
  };

  modal?: {
    borderRadius?: number;
    maxWidth?: number;
    padding?: number;
  };
}

/**
 * Complete theme structure for an agency
 * This is the main interface that combines all theme aspects
 */
export interface AgencyTheme {
  // Theme metadata
  version: ThemeVersion;
  mode: ThemeMode;

  // Color system (both palette and semantic tokens)
  colors: {
    palette: ColorPalette;       // Raw color values
    semantic: SemanticColors;    // Semantic tokens
  };

  // Typography system
  typography: Typography;

  // Spacing system
  spacing: Spacing;

  // Border radius
  radius: BorderRadius;

  // Shadows/elevation
  shadows: Shadows;

  // Motion/animation
  motion: Motion;

  // Component-specific overrides (optional)
  components?: ComponentThemes;
}

/**
 * Feature flags for agency capabilities
 * Following LaunchDarkly/Unleash patterns
 */
export interface FeatureFlags {
  // AI features
  ai_assistant: boolean;
  ai_property_recommendations: boolean;
  ai_lead_scoring: boolean;

  // Integration features
  whatsapp_integration: boolean;
  crm_sync: boolean;
  portal_sync: boolean;

  // Analytics features
  advanced_analytics: boolean;
  custom_reports: boolean;

  // Premium features
  multi_language: boolean;
  white_label_branding: boolean;
  custom_domain: boolean;
}

/**
 * Branding configuration
 */
export interface BrandingConfig {
  // Basic branding
  app_name: string;
  tagline?: string;
  description?: string;

  // Contact information
  contact_email: string;
  contact_phone?: string;
  support_email?: string;
  website_url?: string;

  // Social media (optional)
  social?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };

  // Legal (optional)
  terms_url?: string;
  privacy_url?: string;
  license_number?: string;  // RERA or equivalent
}

/**
 * Business/operational configuration
 */
export interface BusinessConfig {
  // Localization
  default_currency: string;      // ISO 4217 code (e.g., "AED", "USD")
  timezone: string;              // IANA timezone (e.g., "Asia/Dubai")
  language: string;              // ISO 639-1 code (e.g., "en", "ar")
  supported_languages?: string[]; // Additional languages

  // Financial
  commission_rate?: number;      // Default commission %
  vat_rate?: number;             // VAT/tax %

  // Operational
  business_hours?: {
    open: string;   // e.g., "09:00"
    close: string;  // e.g., "18:00"
    timezone: string;
  };

  // Address
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
    postal_code?: string;
  };
}

/**
 * Complete agency settings (stored in database JSONB)
 * This is what gets saved to agencies.settings column
 */
export interface AgencySettings {
  // Settings version (for migrations)
  version: string;  // e.g., "1.0"

  // Theme configuration
  theme: AgencyTheme;

  // Feature toggles
  features: FeatureFlags;

  // Branding
  branding: BrandingConfig;

  // Business configuration
  business: BusinessConfig;

  // Metadata
  metadata?: {
    created_at?: string;
    updated_at?: string;
    updated_by?: string;
  };
}

/**
 * Theme preset (for quick setup)
 * Following WordPress block themes approach
 */
export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  preview_image?: string;
  theme: AgencyTheme;
}

/**
 * Helper type for partial theme updates
 * Allows updating specific parts without full theme object
 */
export type PartialTheme = {
  [K in keyof AgencyTheme]?: AgencyTheme[K] extends object
    ? Partial<AgencyTheme[K]>
    : AgencyTheme[K];
};

/**
 * Validation result for theme validation
 */
export interface ThemeValidationResult {
  valid: boolean;
  errors?: string[];
  warnings?: string[];
}

/**
 * Theme helper utilities (to be implemented in defaults.ts)
 */
export interface ThemeHelpers {
  // Validate a theme object
  validateTheme: (theme: Partial<AgencyTheme>) => ThemeValidationResult;

  // Merge theme with defaults (deep merge)
  mergeWithDefaults: (theme: Partial<AgencyTheme>, defaults: AgencyTheme) => AgencyTheme;

  // Get color with opacity
  withOpacity: (color: string, opacity: number) => string;

  // Check if theme is dark mode
  isDarkMode: (theme: AgencyTheme) => boolean;
}

/**
 * Type guard to check if settings are valid
 */
export function isValidAgencySettings(settings: unknown): settings is AgencySettings {
  if (typeof settings !== 'object' || settings === null) return false;

  const s = settings as Partial<AgencySettings>;

  return (
    typeof s.version === 'string' &&
    typeof s.theme === 'object' &&
    typeof s.features === 'object' &&
    typeof s.branding === 'object' &&
    typeof s.business === 'object'
  );
}

/**
 * Type guard for theme version compatibility
 */
export function isCompatibleThemeVersion(version: string): version is ThemeVersion {
  const supportedVersions: ThemeVersion[] = ['1.0'];
  return supportedVersions.includes(version as ThemeVersion);
}

