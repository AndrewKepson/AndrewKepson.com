---
version: alpha
name: "Andrew Kepson"
description: "Canonical architectural developer editorial tokens for Andrew Kepson using design/visual-languages/refined-minimalism — warm paper, architectural slate, warm stone, alpine mist, clay rose, Outfit + IBM Plex Sans + Fira Code, and full light + dark mode support."
omitted:
  - section: components
    reason: Component contracts live in Red Rocks Base and consuming site CSS consumes these global design tokens.
colors:
  slate: "oklch(0.3976 0.0313 255.71)"
  slate-50: "oklch(0.9456 0.0017 247.84)"
  slate-100: "oklch(0.86 0.007 260)"
  slate-200: "oklch(0.75 0.012 259)"
  slate-300: "oklch(0.6171 0.0191 256.32)"
  slate-400: "oklch(0.5068 0.0255 256.79)"
  slate-600: "oklch(0.3754 0.0296 256.22)"
  slate-700: "oklch(0.335 0.025 255.5)"
  slate-800: "oklch(0.285 0.022 256)"
  slate-900: "oklch(0.245 0.02 256)"
  slate-950: "oklch(0.205 0.017 256)"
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
  mist-700: "oklch(0.46 0.05 248)"
  offwhite: "oklch(0.9848 0.0013 106.42)"
  offwhite-100: "oklch(0.994 0 0)"
  offwhite-600: "oklch(0.9216 0.0013 106.43)"
  ink: "oklch(0.22 0.006 258)"
  ink-300: "oklch(0.49 0.01 258)"
  ink-400: "oklch(0.365 0.012 258)"
  ink-700: "oklch(0.21 0.008 258)"
  ink-900: "oklch(0.175 0.008 258)"
  primary: "{colors.slate}"
  on-primary: "{colors.offwhite}"
  secondary: "{colors.stone}"
  on-secondary: "{colors.ink}"
  accent: "{colors.mist-700}"
  on-accent: "{colors.offwhite}"
  focus: "{colors.slate}"
  surface: "{colors.offwhite}"
  surface-raised: "#ffffff"
  surface-muted: "{colors.stone-100}"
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
    fontSize: 4rem
    fontWeight: 600
    lineHeight: 1.06
  heading-md:
    fontFamily: '"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 2.375rem
    fontWeight: 600
    lineHeight: 1.18
  heading-sm:
    fontFamily: '"Outfit", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.375rem
    fontWeight: 500
    lineHeight: 1.3
  label-md:
    fontFamily: '"Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
  code-md:
    fontFamily: '"Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.65
rounded:
  none: 0px
  sm: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  pill: 9999px
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2.5rem
  xxl: 4rem
  section: 5.75rem
x-design-style:
  schemaVersion: 2
  tokens:
    layout:
      content: 46rem
      wide: 78rem
    breakpoints:
      md: 48rem
      lg: 64rem
    borderWidths:
      default: 1px
      accent: 2px
    borderStyles:
      default: solid
    borders:
      subtle:
        width: default
        style: default
        color: border-subtle
    shadows:
      sm: "0 1px 2px oklch(0.22 0.01 258 / 0.05)"
      md: "0 12px 28px -12px oklch(0.22 0.015 258 / 0.12), 0 2px 6px -2px oklch(0.22 0.015 258 / 0.05)"
      lg: "0 24px 48px -18px oklch(0.22 0.015 258 / 0.16), 0 4px 12px -4px oklch(0.22 0.015 258 / 0.06)"
    durations:
      fast: 180ms
      standard: 320ms
      slow: 520ms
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
      max: 78rem
    typography:
      heading-lg:
        min: 2.625rem
        max: 4rem
      heading-md:
        min: 1.875rem
        max: 2.375rem
      heading-sm:
        min: 1.25rem
        max: 1.375rem
    spacing:
      section:
        min: 3.75rem
        max: 5.75rem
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

- **Visual Language:** `design/visual-languages/refined-minimalism` (Architectural Developer Editorial variant)
- **Motion Tier:** Tier 2 (Editorial Polish — cross-document `@view-transition`, pure CSS scroll-driven reading progress, subtle `sibling-index()` staggered reveals, restrained tactile hover states)
- **Guiding Phrase:** *"Intelligent simplicity with poetic warmth — structure that breathes."*

Andrew Kepson's personal site combines a software engineering & open-source showcase with a long-form technical essay publication. Rather than relying on soft drop shadows or loud gradients, visual authority comes from crisp `1px` architectural hairlines, deliberate negative space, high-contrast `Outfit` headlines, `IBM Plex Sans` reading prose, and `Fira Code` monospace technical detailing.

## 2. Color Architecture (Light + Dark Mode)

- **Light Mode (default):**
  - Canvas: Warm Paper (`--color-surface` `#FAFAF9`)
  - Raised surfaces: Porcelain (`--color-surface-raised` `#FFFFFF`)
  - Muted structural bands: Warm Stone tint (`--color-surface-muted` `#F4F2EC` and `--color-stone` `#DAD7CD`)
  - Structural headings & primary actions: Architectural Slate (`--color-slate` `#3C4858`)
  - Technical links & accents: Deep Alpine Mist (`--color-accent` / `--color-mist-700`)
  - Warm focal accents: Clay Rose (`--color-clay` `#E4A79D` / `--color-clay-700`) — used sparingly (`<= 10%`), never for body text on light surfaces.
- **Dark Mode (`[data-theme="dark"]`):**
  - Canvas: Deep Architectural Slate (`--color-slate-950` `#1B2028`)
  - Raised surfaces: Elevated Slate (`--color-slate-900` `#222833`)
  - Muted bands: Slate 800 (`--color-slate-800` `#2B3340`)
  - Headings & primary ink: Warm Paper (`--color-offwhite` `#FAFAF9`)
  - Secondary body ink: Warm Stone tint (`oklch(0.81 0.008 95)`)
  - Links & focus accents: Alpine Mist (`--color-mist` `#A1B5C9`)
  - Warm focal accents: Clay Rose (`--color-clay` `#E4A79D`)

## 3. Typography System

- **Display (`Outfit`):** Tight-tracked geometric headings (`h1` at `clamp(2.625rem, ..., 4rem)`, `600` weight) and primary UI actions.
- **Editorial Body (`IBM Plex Sans`):** Neutral humanist grotesk (`1.0625rem` / `1.7` line-height, `65ch` comfortable reading measure).
- **Technical Metadata & Code (`Fira Code`):** Monospace index numerals (`01`, `02`), eyebrow labels (`0.75rem`, tracked uppercase), stack tags, dates, reading times, keyboard hints (`⌘K`), and Shiki code frames. Never use decorative slash glyphs (`//`) in eyebrows; use clean middle dots (`·`) or em-dashes (`—`).

## 4. Geometry, Hairlines & Motion

- **Radii:** Crisp architectural micro-radii — `4px` (`--radius-sm`) for buttons, tags, and inputs; `6px` (`--radius-md`) for frames and dialogs; `8px` (`--radius-lg`) max for photography and feature blocks.
- **Separation:** Prefer `1px` `--color-border-subtle` hairlines and subtle tonal surface shifts over resting drop shadows. Reserve `--shadow-md`/`--shadow-lg` strictly for floating overlays (mobile menu, select menus, `⌘K` command dialog).
- **CSS-First Craft:** Cross-document `@view-transition { navigation: auto; }` inlined in `<head>` with `::view-transition { pointer-events: none; }`, CSS scroll-driven reading progress bar on blog posts, and `sibling-index()` staggered list entrances—all cleanly disabled under `prefers-reduced-motion: reduce`.
