# Branding Guidelines (White-Label Real Estate App)

## Colors

**Primary Brand Colors:**

- **Navy** (`#08172a`) - Dark backgrounds, primary text on light
- **Slate** (`#1A2332`) - Cards/modals on dark screens
- **Gold** (`#cda759`) - Primary brand accent
- **Cream** (`#F8F5F2`) - Light backgrounds, primary text on dark
- **White** (`#FFFFFF`) - Pure white

**Secondary Colors:**

- **Muted** (`#A49E8E`) - Secondary text, subtle borders
- **Gold Alpha** (`#cda75933`) - Chips/selected states
- **Tag Beige** (`#E5D1B8`) - General tags background

**Gray Scale:**

- **Gray-100** (`#F3F4F6`) - Very light backgrounds
- **Gray-200** (`#E5E7EB`) - Subtle backgrounds
- **Gray-300** (`#D1D5DB`) - Input borders
- **Gray-400** (`#9CA3AF`) - Placeholder text
- **Gray-500** (`#6B7280`) - Secondary text
- **Gray-600** (`#4B5563`) - Medium dark text
- **Gray-800** (`#1f2937`) - Dark text for hot offer tags

**Status Colors:**

- **Blue** (`#3B82F6`) - Focus states, links
- **Red** (`#EF4444`) - Errors, warnings
- **Green** (`#25D366`) - Verified tags background

**Implementation:**

- Colors defined in `src/theme/tokens.ts` (single source of truth)
- Tailwind classes available via `tailwind.config.js`
- Use `colors` from tokens.ts for StyleSheet/inline styles
- Use Tailwind classes for NativeWind styling

## Typography

**Font System:**

- **All text:** System fonts for optimal performance across platforms
  - iOS: San Francisco
  - Android: Roboto
  - Web: Browser default sans-serif

**Text Sizes:**

- **H1:** 32px - Main headings
- **H2:** 24px - Section headings
- **H3:** 20px - Subsection headings
- **Body:** 16px - Primary text
- **Caption:** 12px - Secondary text

**Font Weights:**

- Regular (400) - Body text
- Medium (500) - Emphasized text
- SemiBold (600) - Headings

**Implementation:**

- Fonts defined in `src/theme/tokens.ts`
- Tailwind classes: `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-caption`
- Use `fonts` from tokens.ts for StyleSheet

## Spacing & Layout

**Spacing Scale (8pt system):**

- **XS:** 4px - Micro spacing
- **SM:** 8px - Small spacing
- **MD:** 12px - Medium spacing
- **LG:** 16px - Large spacing
- **XL:** 24px - Extra large spacing
- **2XL:** 32px - Section spacing
- **3XL:** 40px - Major spacing

**Border Radius:**

- **XS:** 4px - Small elements
- **SM:** 8px - Buttons, inputs
- **MD:** 12px - Cards
- **LG:** 16px - Large cards
- **XL:** 24px - Modals
- **2XL:** 32px - Hero sections

**Touch Targets:**

- Minimum 48x48dp (iOS ~44x44pt)
- Accessibility compliant

**Implementation:**

- Spacing/radii defined in `src/theme/tokens.ts`
- Tailwind classes: `p-xs`, `p-sm`, `rounded-md`, etc.
- Use `spacing`/`radii` from tokens.ts for StyleSheet

## Shadows

**Card Shadow:**

- Shadow Color: `#000`
- Shadow Opacity: 0.25
- Shadow Radius: 12px
- Shadow Offset: (0, 8px)
- Elevation: 6 (Android)

**Implementation:**

- Shadows defined in `src/theme/tokens.ts`
- Use `shadows.card` for React Native StyleSheet

## Iconography

- **Library:** lucide-react-native
- **Style:** Stroke icons
- **Accents:** Gold for active states
- **Size:** Match text size context

## Imagery

- **Style:** Configurable per agency (default: luxury real estate aesthetic)
- **Implementation:** expo-image with caching
- **Content Fit:** `contentFit="cover"`
- **Performance:** Cached images for smooth scrolling

## Theming

- **Default:** Dark theme (navy backgrounds)
- **Accent:** Gold highlights
- **Contrast:** Ensure gold on dark passes accessibility
- **Light sections:** Occasional light backgrounds allowed

## Implementation Notes

**File Structure:**

- `src/theme/tokens.ts` - Default theme tokens (current implementation)
- `src/theme/defaults.ts` - Default theme structure for white-label
- `src/types/theme.ts` - TypeScript interfaces for agency theming
- `tailwind.config.js` - Mirrors tokens for NativeWind classes
- Keep all files synchronized

**Usage:**

- **StyleSheet/Inline:** Import from `src/theme/tokens.ts`
- **NativeWind:** Use Tailwind classes (e.g., `text-gold`, `bg-navy`)
- **Consistency:** Always use tokens, never hardcode values

**White-Label Architecture:**

- Default theme uses luxury navy & gold aesthetic
- Agency-specific themes stored in database (`agencies.settings` JSONB field)
- Theme structure defined in `src/types/theme.ts`
- See `src/theme/defaults.ts` for complete theme specification

## Visual References

- See screenshots in `/reference/branding/screens` for UI reference
- Default aesthetic: Professional luxury real estate (navy/gold)
- Can be customized per agency via database configuration
