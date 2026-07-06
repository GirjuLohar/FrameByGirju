---
name: Studio Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434656'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737688'
  outline-variant: '#c3c5d9'
  surface-tint: '#004dea'
  primary: '#0041c8'
  on-primary: '#ffffff'
  primary-container: '#0055ff'
  on-primary-container: '#e3e6ff'
  inverse-primary: '#b6c4ff'
  secondary: '#5300c4'
  on-secondary: '#ffffff'
  secondary-container: '#6e04ff'
  on-secondary-container: '#ddcdff'
  tertiary: '#455064'
  on-tertiary: '#ffffff'
  tertiary-container: '#5d687d'
  on-tertiary-container: '#dde8ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b6c4ff'
  on-primary-fixed: '#001551'
  on-primary-fixed-variant: '#0039b3'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5600ca'
  tertiary-fixed: '#d8e3fb'
  tertiary-fixed-dim: '#bcc7de'
  on-tertiary-fixed: '#111c2d'
  on-tertiary-fixed-variant: '#3c475a'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-xl:
    fontFamily: Manrope
    fontSize: 72px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  xxl: 64px
  section: 96px
  container_max: 1280px
  gutter: 24px
---

## Brand & Style

This design system is engineered for a high-end AI software studio, merging the clinical precision of enterprise SaaS with the forward-looking energy of modern AI. The aesthetic is inspired by the "Linear-Stripe-Apple" trifecta: characterized by generous whitespace, razor-sharp typography, and a "light-speed" color palette.

The visual narrative focuses on **Modern Minimalism**. It avoids the clutter of traditional enterprise software, favoring high-contrast layouts and isometric 3D illustrations that lend a tangible, "built" feel to abstract digital processes. The interface should feel expensive—this is achieved through micro-interactions, subtle blurs, and a meticulous adherence to a strict geometric grid.

**Visual Principles:**
- **Clarity over Clutter:** Every element must have a functional purpose.
- **Dimensionality:** Depth is used to signify importance, using soft shadows and subtle gradients rather than borders.
- **Future-Forward:** Use of vibrant electric hues against clinical whites to evoke the "intelligence" of AI.

## Colors

The palette is anchored by **Electric Blue** and **Cyber Purple**, creating a high-energy "AI Core" feel. The primary background is kept pure white (#FFFFFF) to maintain a premium, airy atmosphere.

- **Primary & Secondary:** These should be used for call-to-actions, brand accents, and to highlight key data points within the AI visualizations.
- **Dark Slate (#1E293B):** Used exclusively for typography and deep semantic icons to ensure maximum readability and a grounded feel.
- **Interaction States:** Use the Blue-to-Purple gradient for primary buttons to signify "power" and "activation."

## Typography

The system utilizes a dual-typeface approach to balance technical precision with human-centric design.

- **Headlines (Manrope):** Chosen for its modern, geometric structure. Large headings should use tight letter-spacing to create a "locked-in" editorial look.
- **Body (Inter):** The industry standard for readability. Use `body-lg` (18px) for primary narrative content and `body-md` (16px) for UI components and dense data.
- **Technical Accents (JetBrains Mono):** Use for small labels, process steps, or actual code snippets to emphasize the "Software Studio" aspect.

## Layout & Spacing

The design system employs a **12-column fluid grid** housed within a maximum container width of 1280px. This ensures optimal line lengths for reading and organized placement of isometric assets.

- **The 8px Rhythm:** All spacing must be a multiple of 8. This creates a predictable visual cadence.
- **Section Breathing Room:** Use the `section` unit (96px) to separate major content blocks. This aggressive use of whitespace is what defines the "Premium" feel.
- **Mobile Adaptation:** On mobile devices (below 768px), the grid collapses to a 4-column layout with 16px margins. Headlines should scale down using the `-mobile` variants defined in Typography.

## Elevation & Depth

This design system uses **Tonal Layering** and **Ambient Shadows** to create a sense of organized hierarchy.

- **Base Level (Level 0):** Pure White (#FFFFFF).
- **Cards (Level 1):** White background with a "Large/Soft" shadow: `0 20px 40px rgba(30, 41, 59, 0.05)`.
- **Hover State (Level 2):** When interacting with cards, the element should lift (Y-axis -4px) and the shadow should become slightly more pronounced: `0 30px 60px rgba(0, 85, 255, 0.1)`.
- **Glow Effects:** Use a primary-colored glow (drop shadow with blur but 0 offset) for buttons and active status indicators to simulate a digital "on" state.

## Shapes

The shape language is **Rounded (0.5rem base)**, striking a balance between the friendliness of consumer tech and the structure of enterprise software.

- **Buttons & Small Components:** Use `0.5rem` (8px) for a standard, professional feel.
- **Cards & Large Containers:** Use `rounded-lg` (1rem / 16px) to soften the large surface areas.
- **Tags & Badges:** These are the only elements that should use a **Pill-shape** (100px radius) to distinguish them as secondary metadata.

## Components

### Buttons
- **Primary:** Gradient background (Blue to Purple). Subtle inner glow (top-down). White text. On hover: Increase gradient saturation.
- **Secondary:** Transparent background with a 1px border (#E5E7EB). Dark Slate text.
- **Iconography:** Use "Right Arrow" icons in buttons to suggest momentum and progress.

### Cards (Feature, Pricing, Stats)
- **Base Style:** White background, Level 1 shadow, 16px border radius.
- **Internal Spacing:** Use 32px (lg) padding for feature cards to allow the isometric illustrations to breathe.
- **Interaction:** Every card should have a subtle Y-axis lift on hover.

### Navigation & Mega Menu
- **Navigation Bar:** Fixed blur background (glassmorphism) with a thin bottom border.
- **Mega Menu:** 2-column layout. Left side for "Services" with icons, right side for "Featured Solution" with a small isometric thumbnail.

### Form Elements
- **Input Fields:** 1px border (#E5E7EB). On focus: Border changes to Primary Blue with a soft 4px blue outer glow.
- **Labels:** Use `label-caps` typography style for input headers.

### Process Timeline
- **Visuals:** Use a thin dotted line (#E5E7EB) connecting the isometric illustration stages.
- **Active State:** The current step in the process should be highlighted with a Primary Blue circle and a soft glow.

### Accordion & Footer
- **Accordion:** Clean, border-less style. Use a simple Plus/Minus toggle. The header should use `body-lg` bold.
- **Footer:** 4-column layout. Dark Slate text on White background. Include a Newsletter signup with the primary gradient button.