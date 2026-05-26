# Design Document: CMZoo Strategic One-Pager

## Overview

The CMZoo Strategic One-Pager is a single-page interactive web application that communicates Cheyenne Mountain Zoo's strategic narrative across three layers (Guest Journey → Enablers → Strategic Outcomes) and three pillars (People, Planet, Profit). The application is built with Next.js 16 (App Router), Tailwind CSS v4, and shadcn/ui, and is designed to be shared as a single URL with no authentication or client state required.

The core interaction is click-to-expand/collapse on each of the 9 sections (3 layers × 3 pillars). The design prioritizes executive-friendly polish: a full-bleed hero image, organic brushstroke section dividers, layer-specific photography with overlapping label cards, selective paint splash backgrounds, smooth animations, brand-aligned visuals, and responsive layout. Content is static and embedded in the application — no CMS or API is needed.

### Key Design Decisions

1. **Static content embedded in code** — All strategic narrative content is defined in a TypeScript data file. No external data fetching is required, enabling static export and fast load times.
2. **shadcn/ui Accordion for expand/collapse** — Leverages the Radix-based Accordion primitive from shadcn/ui for accessible, animated expand/collapse with keyboard support built in.
3. **CSS-driven animations via Tailwind** — All animations use Tailwind CSS utilities and CSS transitions/keyframes. No JavaScript animation libraries are needed.
4. **Single-page App Router route** — The entire application lives at the root route (`/`) with no client-side routing.
5. **`prefers-reduced-motion` respected at the CSS level** — A single Tailwind plugin/utility disables all transitions when the user prefers reduced motion.
6. **Full-bleed hero with wildlife photography** — Replaces the original solid-color PageHeader with a large background image, gradient overlay, and overlaid text for immediate visual impact.
7. **Organic brushstroke dividers** — Hand-painted SVG edge transitions between every section create the CMZoo-style painted aesthetic. 4 variants with flip support prevent repetition.
8. **Selective paint splash backgrounds** — Watercolor SVG shapes behind layer images (only on layers 0 and 2) add depth without visual overload.
9. **Layer photography with overlapping labels** — Each layer features a contextual Unsplash photo with rounded corners, shadow, and a CMZoo "Custom Experiences"-style overlapping label card.

## Architecture

```mermaid
graph TD
    subgraph "Next.js App Router"
        A[app/layout.tsx] --> B[app/page.tsx]
    end

    subgraph "Page Composition"
        B --> C[HeroSection]
        B --> BD1[BrushstrokeDivider]
        B --> D[IntroText]
        B --> E[LayerSection - Guest Journey]
        B --> BD2[BrushstrokeDivider]
        B --> F[TransitionText - GJ→Enablers]
        B --> BD3[BrushstrokeDivider]
        B --> G[LayerSection - Enablers]
        B --> BD4[BrushstrokeDivider]
        B --> H[TransitionText - Enablers→Outcomes]
        B --> BD5[BrushstrokeDivider]
        B --> I[LayerSection - Strategic Outcomes]
        B --> BD6[BrushstrokeDivider]
        B --> J[ConcludingStatement]
    end

    subgraph "Layer Internals"
        E --> K[LayerHeading]
        E --> LI[Layer Image + PaintSplash + Label Card]
        E --> L[PillarAccordion - People]
        E --> M[PillarAccordion - Planet]
        E --> N[PillarAccordion - Profit]
    end

    subgraph "Accordion Internals"
        L --> O[AccordionTrigger - collapsed view]
        L --> P[AccordionContent - expanded view]
        P --> Q[NarrativeParagraph]
        P --> R[StrategicItemsList]
    end

    subgraph "Visual Enhancement Components"
        C --> HI[Next.js Image - hero photo]
        C --> HG[Gradient Overlay]
        C --> HT[Overlaid Title + Centennial Text]
        BD1 --> BV[4 SVG Variants + flip prop]
        LI --> PS[PaintSplash - cream/grey]
        LI --> IMG[Next.js Image - layer photo]
        LI --> LC[Overlapping Label Card]
    end

    subgraph "Shared"
        S[lib/data.ts - content data]
        T[lib/theme.ts - brand tokens]
        U[components/ui/ - shadcn primitives]
        NC[next.config.ts - image remote patterns]
    end
```

### Rendering Strategy

- **Server Components by default** — The page layout, hero section, brushstroke dividers, intro text, transition text, and concluding statement are all React Server Components (RSC). No client JavaScript is shipped for static content.
- **Client Components for interactivity** — The `PillarAccordion` component (wrapping shadcn/ui's Accordion) is a Client Component (`"use client"`) because it manages expand/collapse state.
- **Static Generation** — The page uses `generateStaticParams` or default static rendering. No `getServerSideProps` equivalent is needed since content is embedded.
- **Remote Image Configuration** — `next.config.ts` configures `images.remotePatterns` to allow `images.unsplash.com` for placeholder photography. The hero image uses `preload` for LCP optimization.

### Page Composition (app/page.tsx)

The page composes components in this order:
1. `HeroSection` — full-bleed hero with wildlife photo
2. `BrushstrokeDivider` (variant 1) — transition from hero to content
3. `IntroText` — strategic summary
4. `LayerSection` (Guest Journey, index 0) — with cream paint splash
5. `BrushstrokeDivider` (variant 2, flipped)
6. `TransitionText` (GJ → Enablers)
7. `BrushstrokeDivider` (variant 3)
8. `LayerSection` (Enablers, index 1) — no paint splash
9. `BrushstrokeDivider` (variant 4, flipped)
10. `TransitionText` (Enablers → Outcomes)
11. `BrushstrokeDivider` (variant 2)
12. `LayerSection` (Outcomes, index 2) — with grey paint splash
13. `BrushstrokeDivider` (variant 3, flipped)
14. `ConcludingStatement`

### File Structure

```
app/
├── layout.tsx          # Root layout with fonts, metadata, theme
├── page.tsx            # Single page composing all layers
├── globals.css         # Tailwind directives + custom keyframes
components/
├── ui/                 # shadcn/ui primitives (accordion, card, etc.)
├── hero-section.tsx    # Full-bleed hero image with gradient overlay and overlaid text
├── brushstroke-divider.tsx # Organic SVG edge transitions (4 variants + flip)
├── paint-splash.tsx    # Watercolor SVG backgrounds (cream/grey variants)
├── page-header.tsx     # Legacy: original solid-color header (replaced by HeroSection)
├── intro-text.tsx      # Opening strategic summary
├── layer-section.tsx   # Container for one layer (heading + image + label + 3 pillars)
├── layer-heading.tsx   # Layer title with decorative elements
├── pillar-accordion.tsx # Client component: expand/collapse per pillar (enhanced)
├── narrative-paragraph.tsx # Expanded narrative content
├── strategic-items-list.tsx # Bulleted list of strategic items
├── transition-text.tsx # Connective text between layers
├── concluding-statement.tsx # Final summary
├── animal-icon.tsx     # SVG animal silhouette component
└── decorative-element.tsx  # Watercolor/organic shape accents
lib/
├── data.ts             # All content: layers, pillars, items, narratives
├── theme.ts            # Brand color tokens, pillar accent mapping
├── fonts.ts            # Font configuration (serif + sans-serif)
├── utils.ts            # cn() utility from shadcn/ui
└── validate-content.ts # Build-time content validation
next.config.ts          # Next.js config with Unsplash remote image patterns
```

## Components and Interfaces

### HeroSection

Server Component displaying a full-bleed hero image with gradient overlay and overlaid text. Replaces the original PageHeader.

```typescript
// components/hero-section.tsx
interface HeroSectionProps {
  title: string;           // "Cheyenne Mountain Zoo Strategic Story"
  centennialText: string;  // "100 Years"
}
```

Renders a full-viewport-width header with:
- A background wildlife photograph (Unsplash giraffes) using Next.js `Image` with `fill` and `preload` for LCP optimization
- A dark gradient overlay (`bg-gradient-to-t from-brand-brown-900/80 via-brand-brown-800/40 to-transparent`)
- Centennial text in uppercase tracking-widest orange accent
- Page title in serif bold cream text with drop shadow
- Responsive height: `h-[50vh] min-h-[360px] max-h-[560px]`

### BrushstrokeDivider

Server Component rendering organic, hand-painted SVG edge transitions between sections.

```typescript
// components/brushstroke-divider.tsx
interface BrushstrokeDividerProps {
  variant?: 1 | 2 | 3 | 4;   // 4 distinct SVG path variants
  flip?: boolean;              // Horizontal flip via scale-x-[-1]
  className?: string;
}
```

Creates CMZoo-style painted transitions using layered SVG paths in cream/beige tones. Each variant has a unique organic edge profile. The `flip` prop mirrors the shape horizontally to double the visual variety. Rendered with `aria-hidden="true"` and negative vertical margin (`-my-px`) for seamless section joins.

### PaintSplash

Server Component rendering watercolor/paint splash SVG backgrounds behind layer images.

```typescript
// components/paint-splash.tsx
interface PaintSplashProps {
  variant?: "cream" | "grey";   // Color variant
  position?: "left" | "right";  // Offset position relative to image
  className?: string;
}
```

Renders a decorative, multi-layered organic SVG shape positioned absolutely behind the layer image. Uses muted cream (`#f5e9d4`, `#faf3e6`, `#fdf9f3`) or grey-sage (`#e8ebe3`, `#d1d7c7`, `#f6f7f4`) tones at varying opacities. Only applied selectively (layers 0 and 2, not all layers) to avoid visual overload.

### PageHeader (Legacy)

Original solid-color header component. Retained in codebase but replaced by HeroSection in the page composition.

```typescript
// components/page-header.tsx
interface PageHeaderProps {
  title: string;           // "Cheyenne Mountain Zoo Strategic Story"
  centennialText: string;  // "100 Years"
}
```

### LayerSection

Server Component that wraps a single layer (Guest Journey, Enablers, or Outcomes).

```typescript
// components/layer-section.tsx
interface LayerSectionProps {
  layer: Layer;            // Data object for this layer
  index: number;          // 0, 1, 2 — used for staggered entrance animation
}
```

Renders the layer heading, a prominent layer-specific photograph, and then delegates to `PillarAccordion` for each of the three pillars. Applies the staggered entrance animation class based on `index`.

**Image and Label Card:** Each layer includes a contextual Unsplash photograph displayed with:
- Rounded corners (`rounded-xl`) and drop shadow (`shadow-md`)
- An overlapping label card positioned at `-bottom-3 left-4` with the layer name in serif bold text on a white card with subtle border
- Optional `PaintSplash` component behind the image (only on layers at index 0 and 2)

**Image mapping:**
- `guest-journey`: Family/visitor imagery
- `enablers`: Animal care/zookeeper imagery
- `outcomes`: Wildlife portrait (giraffe close-up)

### PillarAccordion (Client Component)

The core interactive component. Wraps shadcn/ui's `Accordion` in `"multiple"` mode so any number of sections can be open simultaneously.

```typescript
// components/pillar-accordion.tsx
"use client"

interface PillarAccordionProps {
  pillars: Pillar[];       // Array of 3 pillars for this layer
  layerId: string;         // Unique layer identifier for accordion value keys
}
```

Uses shadcn/ui's `<Accordion type="multiple">` which:
- Allows multiple items open at once (Requirement 3.4)
- Provides keyboard support (Enter/Space to toggle — Requirement 3.6)
- Manages open/closed state internally
- Renders `AccordionItem`, `AccordionTrigger`, `AccordionContent` per pillar

**Enhanced Expanded State:**
- Wider accent bar (`w-1.5`) on the left edge in pillar color
- Elevated shadow on expand (`data-[state=open]:shadow-md`)
- Subtle pillar-colored background tint on expanded state (e.g., `data-[state=open]:bg-brand-orange-400/[0.02]` for People)
- Border color intensifies on expand (`data-[state=open]:border-brand-sage-300`)

### AccordionTrigger (Collapsed View)

Displays pillar name, subtitle, icon, and accent color bar. This is the always-visible clickable area.

```typescript
interface CollapsedViewProps {
  pillar: Pillar;
  accentColor: string;     // Tailwind color class for this pillar
  icon: React.ReactNode;   // Animal silhouette SVG
}
```

### AccordionContent (Expanded View)

Displays narrative paragraph and strategic items list when expanded.

```typescript
interface ExpandedViewProps {
  narrative: string;       // 2-5 sentence paragraph
  items: StrategicItem[];  // 3-7 items with labels
}
```

### TransitionText

Server Component for the connective narrative between layers.

```typescript
interface TransitionTextProps {
  text: string;            // 1-2 sentences connecting layers
  fromLayer: string;       // Name of layer above
  toLayer: string;         // Name of layer below
}
```

### AnimalIcon

SVG component rendering animal silhouettes.

```typescript
interface AnimalIconProps {
  animal: "giraffe" | "penguin" | "otter" | "elephant";
  className?: string;
  size?: number;           // Default 24
}
```

### DecorativeElement

Positioned decorative accents (watercolor shapes, organic curves) that never overlap text.

```typescript
interface DecorativeElementProps {
  variant: "brush-stroke" | "organic-blob" | "leaf-pattern";
  position: "top-right" | "bottom-left" | "center-right";
  className?: string;
}
```

## Data Models

### Content Data Structure

All content is defined in `lib/data.ts` as typed constants:

```typescript
// lib/data.ts

export interface StrategicItem {
  id: string;
  label: string;
  description?: string;
}

export interface Pillar {
  id: "people" | "planet" | "profit";
  name: string;                    // "People", "Planet", "Profit"
  subtitle: string;                // Layer-specific subtitle
  collapsedSummary: string;        // ≤2 sentences for collapsed state
  narrative: string;               // 2-5 sentences for expanded state
  items: StrategicItem[];          // 3-7 strategic items
  icon: "giraffe" | "penguin" | "otter" | "elephant";
}

export interface Layer {
  id: "guest-journey" | "enablers" | "outcomes";
  name: string;                    // "Guest Journey", "Enablers", "Strategic Outcomes"
  pillars: [Pillar, Pillar, Pillar]; // Exactly 3, ordered: People, Planet, Profit
}

export interface TransitionBlock {
  id: string;
  text: string;                    // Connective narrative
  fromLayerName: string;
  toLayerName: string;
}

export interface PageContent {
  title: string;
  centennialText: string;
  introText: string;               // 1-3 sentences, ≤300 chars
  layers: [Layer, Layer, Layer];   // Exactly 3, ordered: GJ, Enablers, Outcomes
  transitions: [TransitionBlock, TransitionBlock]; // Between layers
  concludingStatement: string;     // References all 3 layers by name
}
```

### Theme Configuration

```typescript
// lib/theme.ts

export const brandColors = {
  sage: {
    50: "#f6f7f4",
    100: "#e8ebe3",
    200: "#d1d7c7",
    300: "#adb89e",
    400: "#8a9a74",
    500: "#6b7d56",
    600: "#546443",
    700: "#434f36",
    800: "#38412e",
    900: "#2f3628",
  },
  cream: {
    50: "#fefdfb",
    100: "#fdf9f3",
    200: "#faf3e6",
    300: "#f5e9d4",
  },
  brown: {
    700: "#4a3728",
    800: "#3d2e21",
    900: "#2c2118",
  },
  orange: {
    400: "#e8863a",
    500: "#d4722a",
    600: "#b85e1f",
  },
} as const;

export const pillarAccents = {
  people: "orange",    // Orange accent for People pillar
  planet: "sage",      // Sage green for Planet pillar
  profit: "brown",     // Dark brown for Profit pillar
} as const;

export const pillarIcons = {
  people: "giraffe",
  planet: "otter",
  profit: "elephant",
} as const;
```

### Tailwind Configuration Extension

```typescript
// tailwind.config.ts (relevant extension)
{
  theme: {
    extend: {
      colors: {
        brand: brandColors,
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0", opacity: "0" },
          to: { height: "var(--radix-accordion-content-height)", opacity: "1" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)", opacity: "1" },
          to: { height: "0", opacity: "0" },
        },
        "layer-entrance": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 300ms ease-in-out",
        "accordion-up": "accordion-up 300ms ease-in-out",
        "layer-entrance": "layer-entrance 500ms ease-out forwards",
      },
    },
  },
}
```

### Animation Strategy

| Animation | Trigger | Duration | Easing | Reduced Motion |
|-----------|---------|----------|--------|----------------|
| Accordion expand | Click/Enter/Space | 300ms | ease-in-out | Instant (no transition) |
| Accordion collapse | Click/Enter/Space | 300ms | ease-in-out | Instant (no transition) |
| Content fade-in | Section expanding | 200ms (within accordion-down) | ease-in | Instant (opacity: 1) |
| Content fade-out | Section collapsing | 200ms (within accordion-up) | ease-out | Instant (opacity: 0) |
| Layer entrance | Page load | 500ms per layer | ease-out | Instant (no animation) |
| Layer stagger | Page load | 150ms delay between layers | — | No stagger |

**Reduced Motion Implementation:**

```css
/* globals.css */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Animation Interruption Handling:**

The shadcn/ui Accordion (built on Radix) handles animation interruption natively. When a user clicks during an in-progress animation, Radix cancels the current animation and transitions to the new target state. No custom queue management is needed.

### shadcn/ui Component Usage

| shadcn/ui Component | Usage | Customization |
|---------------------|-------|---------------|
| `Accordion` | Expand/collapse sections | `type="multiple"`, custom animation keyframes |
| `AccordionItem` | Individual pillar section | Brand accent border-left (w-1.5), elevated shadow on expand, pillar-tinted bg |
| `AccordionTrigger` | Clickable collapsed header | Custom layout with icon, title, subtitle |
| `AccordionContent` | Expanded content area | Narrative + items list |
| `Card` | Layer container | Subtle shadow, cream background |
| `Badge` | Pillar label accent | Pillar-specific accent color |

### Next.js Image Configuration

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://images.unsplash.com/**")],
    qualities: [75, 80],
  },
};
```

This enables Next.js `<Image>` to load optimized images from Unsplash for the hero section and layer photographs.

### Accessibility Approach

- **Keyboard navigation**: Handled by Radix Accordion (Tab to focus, Enter/Space to toggle)
- **ARIA attributes**: Radix provides `aria-expanded`, `aria-controls`, `role="region"` automatically
- **Color contrast**: All text/background combinations verified against WCAG 2.1 AA (4.5:1 body, 3:1 headings)
- **Touch targets**: Minimum 44×44px on mobile via padding on AccordionTrigger
- **Reduced motion**: System-level preference respected via CSS media query
- **Semantic HTML**: Layers use `<section>` with `aria-labelledby`, headings follow proper hierarchy (h1 → h2 → h3)

### Responsive Breakpoints

| Breakpoint | Layout Behavior |
|------------|----------------|
| ≥1024px (lg) | Full layout with decorative elements, centennial branding visible |
| 768px–1023px (md) | Single-column, full-width sections, reduced decorative elements |
| <768px (sm) | Single-column, 44px min touch targets, 16px min body text, 18px min headings |

All breakpoints maintain the same vertical stacking order (Guest Journey → Enablers → Outcomes) and pillar order (People → Planet → Profit) within each layer.


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Data Structure Integrity

*For any* valid `PageContent` object, the `layers` array SHALL have exactly 3 entries with IDs `["guest-journey", "enablers", "outcomes"]` in that order, and each layer SHALL have exactly 3 pillars with IDs `["people", "planet", "profit"]` in that order.

**Validates: Requirements 1.1, 2.1**

### Property 2: Pillar Visual Identity Consistency

*For any* pillar ID (people, planet, or profit), the accent color and icon assigned to that pillar SHALL be identical regardless of which layer it appears in.

**Validates: Requirements 2.4, 2.5**

### Property 3: Toggle Interaction Correctness

*For any* section in the application, activating it (via click, Enter, or Space) when in collapsed state SHALL result in expanded state, and activating it when in expanded state SHALL result in collapsed state.

**Validates: Requirements 3.1, 3.2, 3.6**

### Property 4: Simultaneous Expansion

*For any* subset of the 9 sections, expanding all sections in that subset SHALL result in all of them being in expanded state simultaneously — expanding one section SHALL NOT collapse any other section.

**Validates: Requirements 3.4**

### Property 5: Expanded Content Validity

*For any* pillar across all layers, when in expanded state, the narrative SHALL contain between 2 and 5 sentences (inclusive), and the items list SHALL contain between 3 and 7 items (inclusive).

**Validates: Requirements 3.3, 4.4, 5.4, 6.4**

### Property 6: Collapsed Summary Brevity

*For any* pillar across all layers, the collapsed summary text SHALL contain no more than 2 sentences.

**Validates: Requirements 4.5, 5.5, 6.5**

### Property 7: Color Contrast WCAG AA Compliance

*For any* text-to-background color pair used in the brand theme, the computed contrast ratio SHALL be at least 4.5:1 for body text sizes and at least 3:1 for heading text sizes.

**Validates: Requirements 7.1**

### Property 8: Intro Text Constraints

*For any* valid `PageContent`, the `introText` field SHALL contain between 1 and 3 sentences and SHALL NOT exceed 300 characters in length.

**Validates: Requirements 11.1**

### Property 9: Transition Block Structure

*For any* valid `PageContent`, the `transitions` array SHALL have exactly 2 entries, one connecting Guest Journey to Enablers and one connecting Enablers to Strategic Outcomes.

**Validates: Requirements 11.2**

### Property 10: Narrative Cross-Layer Reference

*For any* pillar narrative in expanded state, the narrative text SHALL contain at least one explicit reference (by name) to the layer directly above or below the current layer.

**Validates: Requirements 11.3**

### Property 11: Concluding Statement Completeness

*For any* valid `PageContent`, the `concludingStatement` SHALL contain all three layer names: "Guest Journey", "Enablers", and "Strategic Outcomes".

**Validates: Requirements 11.4**

## Error Handling

Since this is a static content application with no external data fetching, API calls, or user input beyond click interactions, the error surface is minimal. The following error scenarios are addressed:

### Build-Time Errors

| Scenario | Handling |
|----------|----------|
| Content data fails TypeScript type checking | Build fails with type error — caught at development time |
| Missing required content fields | TypeScript strict mode prevents compilation |
| Invalid pillar/layer IDs | Union types restrict to valid literals |

### Runtime Errors

| Scenario | Handling |
|----------|----------|
| JavaScript fails to load | Server-rendered HTML displays all content in collapsed state (graceful degradation) |
| Animation API not supported | CSS animations degrade gracefully; content still toggles |
| Font fails to load | Fallback system fonts (Georgia for serif, system-ui for sans) |

### Accessibility Errors

| Scenario | Handling |
|----------|----------|
| Screen reader cannot parse accordion | Radix provides ARIA attributes automatically |
| User cannot use mouse | Full keyboard navigation via Radix Accordion |
| Reduced motion not detected | CSS media query is passive — no JS detection needed |

### Content Validation (Development Time)

A content validation utility (`lib/validate-content.ts`) will verify at build time:
- All narratives are 2-5 sentences
- All collapsed summaries are ≤2 sentences
- All item lists have 3-7 entries
- Intro text is ≤300 characters
- Concluding statement references all layer names
- Narratives reference adjacent layers

This runs as part of the build process or as a pre-commit check.

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

Unit tests verify specific examples and edge cases:

- **Content data tests**: Verify specific content requirements (e.g., Guest Journey People has ≥5 items covering ticketing, giraffe feeding, etc.)
- **Component render tests**: Verify each component renders expected elements (headings, icons, text)
- **Initial state test**: Verify page loads with all sections collapsed
- **Responsive class tests**: Verify correct Tailwind classes at different breakpoints
- **Animation configuration tests**: Verify CSS animation durations are within 200-400ms range
- **Reduced motion test**: Verify media query disables animations
- **Accessibility tests**: Verify ARIA attributes, semantic HTML structure

### Property-Based Tests (fast-check)

Property-based tests verify universal correctness properties across generated inputs:

- **Library**: [fast-check](https://github.com/dubzzz/fast-check) for TypeScript/JavaScript
- **Minimum iterations**: 100 per property test
- **Tag format**: `Feature: cmzoo-strategic-onepager, Property {N}: {title}`

Properties to implement:
1. Data structure integrity (generate PageContent variants, verify structure)
2. Pillar visual identity consistency (verify color/icon mapping is pure function of pillar ID)
3. Toggle interaction correctness (simulate click sequences, verify state)
4. Simultaneous expansion (generate random subsets, verify independence)
5. Expanded content validity (verify narrative sentence count and item count bounds)
6. Collapsed summary brevity (verify sentence count ≤ 2)
7. Color contrast WCAG AA (compute contrast for all theme color pairs)
8. Intro text constraints (verify length and sentence bounds)
9. Transition block structure (verify exactly 2 transitions)
10. Narrative cross-layer reference (verify adjacent layer name appears)
11. Concluding statement completeness (verify all 3 layer names present)

### Integration / Smoke Tests

- **Build verification**: `next build` completes with zero errors
- **Single-route verification**: No internal navigation links exist
- **Static export**: Verify the app can be statically exported
- **No client state dependency**: Grep for localStorage/sessionStorage/cookie usage

### Visual Regression Tests (Optional)

- Storybook snapshots for each component at key breakpoints
- Percy or Chromatic for visual diff on PRs

### Test File Structure

```
__tests__/
├── unit/
│   ├── content-data.test.ts        # Content requirements verification
│   ├── page-header.test.tsx        # Header component rendering
│   ├── layer-section.test.tsx      # Layer component rendering
│   ├── pillar-accordion.test.tsx   # Accordion interaction
│   └── theme.test.ts              # Color contrast, font config
├── property/
│   ├── data-structure.property.ts  # Properties 1, 5, 6, 8, 9, 10, 11
│   ├── visual-identity.property.ts # Property 2
│   ├── interaction.property.ts     # Properties 3, 4
│   └── accessibility.property.ts   # Property 7
└── smoke/
    ├── build.test.ts              # next build succeeds
    └── static-render.test.ts      # No client state dependencies
```
