---
version: alpha
name: "Andrew Kepson"
description: "Canonical post-minimalist personal site and engineering portfolio tokens for Andrew Kepson using design/visual-languages/refined-minimalism — warm stone, architectural slate, clay rose, alpine mist, and Outfit + IBM Plex Sans + Fira Code typography."
omitted:
  - section: components
    reason: Component contracts live in Red Rocks Base and consuming site CSS consumes these global design tokens.
colors:
  slate: "oklch(0.3976 0.0313 255.71)"
  slate-50: "oklch(0.9456 0.0017 247.84)"
  slate-100: "oklch(0.835 0.0077 260.73)"
  slate-200: "oklch(0.7268 0.0129 259.82)"
  slate-300: "oklch(0.6171 0.0191 256.32)"
  slate-400: "oklch(0.5068 0.0255 256.79)"
  slate-600: "oklch(0.3754 0.0296 256.22)"
  slate-700: "oklch(0.3525 0.0264 255.1)"
  slate-800: "oklch(0.3296 0.0246 255.7)"
  slate-900: "oklch(0.3064 0.0228 256.41)"
  slate-950: "oklch(0.2853 0.02 251.55)"
  stone: "oklch(0.8788 0.0139 93)"
  stone-50: "oklch(0.9826 0.0017 67.8)"
  stone-100: "oklch(0.9611 0.0041 91.45)"
  stone-200: "oklch(0.9425 0.0068 97.36)"
  stone-300: "oklch(0.9215 0.0096 93.57)"
  stone-400: "oklch(0.8999 0.011 95.18)"
  stone-600: "oklch(0.8233 0.0128 91.54)"
  stone-700: "oklch(0.7661 0.0114 95.21)"
  clay: "oklch(0.7831 0.0741 29.33)"
  clay-100: "oklch(0.9341 0.0224 27.81)"
  clay-400: "oklch(0.8211 0.0618 28.51)"
  clay-600: "oklch(0.734 0.069 29.13)"
  clay-700: "oklch(0.54 0.075 29)"
  mist: "oklch(0.7643 0.0363 248.3)"
  mist-100: "oklch(0.9289 0.0097 252.81)"
  mist-400: "oklch(0.8061 0.0294 246.55)"
  mist-600: "oklch(0.7164 0.0339 246.85)"
  mist-700: "oklch(0.47 0.048 248)"
  offwhite: "oklch(0.9848 0.0013 106.42)"
  offwhite-100: "oklch(0.994 0 0)"
  offwhite-600: "oklch(0.9216 0.0013 106.43)"
  ink: "oklch(0.235 0 0)"
  ink-300: "oklch(0.5173 0 0)"
  ink-400: "oklch(0.3753 0 0)"
  ink-700: "oklch(0.2134 0 0)"
  ink-900: "oklch(0.1913 0 0)"
  primary: "{colors.slate}"
  on-primary: "{colors.offwhite}"
  secondary: "{colors.stone}"
  on-secondary: "{colors.ink}"
  accent: "{colors.mist-700}"
  on-accent: "{colors.offwhite}"
  focus: "{colors.slate}"
  surface: "{colors.offwhite}"
  surface-raised: "#ffffff"
  surface-muted: "{colors.stone-200}"
  on-surface: "{colors.ink}"
  text-muted: "{colors.ink-400}"
  border: "{colors.slate-200}"
  border-subtle: "{colors.slate-100}"
  error: "#b42318"
  error-surface: "#fef3f2"
  success: "#166534"
  warning: "#9a3412"
typography:
  body-md:
    fontFamily: '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.0625rem
    fontWeight: 400
    lineHeight: 1.7
  heading-lg:
    fontFamily: '"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 3.75rem
    fontWeight: 600
    lineHeight: 1.1
  heading-md:
    fontFamily: '"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 2.25rem
    fontWeight: 600
    lineHeight: 1.2
  heading-sm:
    fontFamily: '"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.5rem
    fontWeight: 500
    lineHeight: 1.3
  label-md:
    fontFamily: '"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 0.8125rem
    fontWeight: 500
    lineHeight: 1.4
  code-md:
    fontFamily: '"Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.65
rounded:
  none: 0px
  sm: 0.375rem
  md: 0.5rem
  lg: 0.75rem
  pill: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  xxl: 4rem
  section: 6rem
x-design-style:
  schemaVersion: 2
  tokens:
    layout:
      content: 48rem
      wide: 80rem
    breakpoints:
      md: 48rem
      lg: 64rem
    borderWidths:
      default: 1px
      accent: 4px
    borderStyles:
      default: solid
    borders:
      subtle:
        width: default
        style: default
        color: border-subtle
    shadows:
      sm: "0 4px 10px oklch(0.235 0 0 / 0.08)"
      md: "0 8px 20px oklch(0.235 0 0 / 0.1)"
      lg: "0 12px 32px oklch(0.235 0 0 / 0.12)"
    durations:
      fast: 200ms
      standard: 300ms
      slow: 500ms
    easings:
      standard: "cubic-bezier(0.22, 1, 0.36, 1)"
    opacity:
      disabled: 0.5
    zIndex:
      dropdown: 50
      modal: 400
  fluid:
    viewport:
      min: 23.4375rem
      max: 80rem
    typography:
      heading-lg:
        min: 2.5rem
        max: 3.75rem
      heading-md:
        min: 1.875rem
        max: 2.25rem
      heading-sm:
        min: 1.25rem
        max: 1.5rem
    spacing:
      section:
        min: 3.75rem
        max: 6rem
  contrastPairs:
    - foreground: on-surface
      background: surface
    - foreground: on-surface
      background: surface-raised
    - foreground: on-surface
      background: surface-muted
    - foreground: text-muted
      background: surface
    - foreground: on-primary
      background: primary
    - foreground: on-secondary
      background: secondary
    - foreground: on-accent
      background: accent
    - foreground: error
      background: error-surface
---

# Brand Design System — Andrew Kepson

## 1. Visual Language & Positioning

- **Visual Language:** `design/visual-languages/refined-minimalism`
- **Motion Tier:** Tier 2 (Editorial Polish — calm, deliberate micro-interactions and restrained hover feedback; never flashy or distracting)
- **Guiding Phrase:** *"Intelligent simplicity with poetic warmth — structure that breathes."*

Andrew Kepson's personal site is a developer portfolio, open-source showcase, and essay archive. The design feels architectural and quietly confident: generous whitespace, warm stone and cool slate neutrality, crisp typography (`Outfit` + `IBM Plex Sans` + `Fira Code`), and visual depth built from tonal contrast and subtle elevation rather than loud saturation.

## 2. Color Usage & Proportions

- **Warm Paper (`surface` / `--color-offwhite` `#FAFAF9`):** Primary page canvas across all routes.
- **Warm Stone (`secondary` / `--color-stone` `#DAD7CD` and `--color-surface-muted`):** Neutral structural surfaces, section alternation, code snippet chrome, and secondary buttons (~50–60% combined with `offwhite`).
- **Architectural Slate (`primary` / `--color-slate` `#3C4858`):** Structural anchor, primary headings, primary CTA buttons, dark contrast bands, and focus outlines (~25–30%).
- **Alpine Mist (`--color-mist` `#A1B5C9` / `--color-accent` `#4F6A85`):** Cool counterbalance for hover transitions, metadata chips, focus rings, and technical accents (~10–15%).
- **Clay Rose (`--color-clay` `#E4A79D`):** Warm emotional accent used sparingly (`<= 10%`); never used as light-mode body text due to low contrast.
- **Charcoal Ink (`--color-ink` `#1E1E1E` / `--color-text-muted`):** High-contrast reading ink for prose and UI labels.

## 3. Typography System

- **Display & Navigation (`Outfit`):** Clean geometric sans-serif for `h1`–`h4`, site wordmark, navigation links, buttons, and metadata eyebrows (`600` for primary/section headings, `500` for subheadings and UI labels).
- **Body & Editorial Prose (`IBM Plex Sans`):** Neutral humanist grotesk optimized for long-form technical essays, form labels, and metadata (`1.0625rem` / `1.7` line-height, comfortable `65ch` measure).
- **Code & Technical Copy (`Fira Code`):** Monospace family for Shiki-highlighted code snippets, inline commands, package names, and technical identifiers.

## 4. Layout, Geometry & Elevation

- **Containers:** Narrow prose (`48rem` / `768px`), mid-width feature layouts (`64rem`–`72rem`), full wide shell (`80rem` / `1280px`).
- **Radii:** Crisp architectural rounding — `6px` (`--radius-sm`) for buttons and inputs, `8px` (`--radius-md`) for code blocks/tables/dropdowns, `12px` (`--radius-lg`) for feature cards and photography.
- **Elevation:** Soft neutral shadows (`--shadow-sm`, `--shadow-md`, `--shadow-lg`) paired with subtle `1px` slate hairlines (`--color-border-subtle`). Avoid thick single-side colored borders on rounded cards.

## 5. Interaction, Motion & Accessibility

- **Motion:** Default `200ms`–`300ms` transitions using `cubic-bezier(0.22, 1, 0.36, 1)`. Subtle `1px–2px` tactile shifts on hover/active; never scale photography above `1.02`. Honor `prefers-reduced-motion: reduce`.
- **Accessibility:** Minimum `4.5:1` contrast for all body and label text (`3:1` for large headings/UI controls), visible `2px` focus rings on keyboard focus, native HTML landmarks (`SkipLink`, `SiteHeader`, `main`, `SiteFooter`), and out-of-flow mobile navigation drawers that never cause layout shift.
- **Headless WordPress & Technical Writing:** WordPress rendered HTML maps cleanly into Red Rocks Base and site `.variant-*` surfaces, semantic `Prose` typography, and Shiki `github-dark` code frames with accessible copy controls.
