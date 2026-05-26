# Implementation Plan: CMZoo Strategic One-Pager

## Overview

This plan implements the CMZoo Strategic One-Pager as a Next.js 14+ App Router application with Tailwind CSS and shadcn/ui. Tasks are organized to build incrementally: project scaffolding and theming first, then the data layer, followed by components from simple (static) to complex (interactive), and finally animations, responsive polish, and testing.

## Tasks

- [x] 1. Project setup and configuration
  - [x] 1.1 Initialize Next.js 14+ project with App Router, TypeScript, and Tailwind CSS
    - Run `npx create-next-app@latest` with App Router, TypeScript, Tailwind, and ESLint options
    - Verify the project builds successfully with `next build`
    - _Requirements: 12.1, 12.2, 12.4_

  - [x] 1.2 Install and configure shadcn/ui with Accordion and Card components
    - Initialize shadcn/ui with `npx shadcn-ui@latest init`
    - Add Accordion component: `npx shadcn-ui@latest add accordion`
    - Add Card component: `npx shadcn-ui@latest add card`
    - Add Badge component: `npx shadcn-ui@latest add badge`
    - Verify components are available in `components/ui/`
    - _Requirements: 12.3_

  - [x] 1.3 Configure custom fonts (Playfair Display serif + Inter sans-serif)
    - Install `@next/font` or use `next/font/google` to load Playfair Display and Inter
    - Create `lib/fonts.ts` exporting font configurations
    - Apply fonts in `app/layout.tsx` with appropriate CSS variables
    - Set `font-serif` and `font-sans` in Tailwind config
    - _Requirements: 7.2_

  - [x] 1.4 Extend Tailwind config with CMZoo brand tokens and animation keyframes
    - Add `brandColors` (sage, cream, brown, orange) to `tailwind.config.ts` under `theme.extend.colors.brand`
    - Add custom `fontFamily` entries for serif and sans
    - Add `accordion-down`, `accordion-up`, and `layer-entrance` keyframes
    - Add corresponding animation utilities
    - _Requirements: 7.1, 8.1, 8.3_

- [x] 2. Theme and brand utilities
  - [x] 2.1 Create `lib/theme.ts` with brand color tokens, pillar accent mapping, and pillar icon mapping
    - Define `brandColors`, `pillarAccents`, and `pillarIcons` constants as specified in the design
    - Export typed constants for use across components
    - _Requirements: 2.4, 2.5, 7.1_

  - [x] 2.2 Create `lib/utils.ts` with the `cn()` class merge utility
    - Implement the standard shadcn/ui `cn()` utility using `clsx` and `tailwind-merge`
    - _Requirements: 12.3_

  - [x] 2.3 Add reduced-motion CSS media query to `app/globals.css`
    - Add `@media (prefers-reduced-motion: reduce)` rule that sets animation-duration and transition-duration to near-zero
    - Ensure all animations are disabled when user prefers reduced motion
    - _Requirements: 8.5_

- [x] 3. Data layer
  - [x] 3.1 Create `lib/data.ts` with full TypeScript interfaces and content data
    - Define `StrategicItem`, `Pillar`, `Layer`, `TransitionBlock`, and `PageContent` interfaces
    - Implement the complete `pageContent` constant with all 3 layers, 9 pillars, narratives, items, transitions, intro text, and concluding statement
    - Guest Journey People: minimum 5 items covering ticketing, giraffe feeding, exhibits, educational moments, guest services
    - Guest Journey Planet: minimum 3 items covering conservation storytelling, habitat exhibits, sustainability touchpoints
    - Guest Journey Profit: minimum 4 items covering donor/member touchpoints, events, food/retail, revenue experiences
    - Enablers People: minimum 7 items covering staff culture, workforce effectiveness, docent training, animal care, guest services ops, leadership development, volunteer engagement
    - Enablers Planet: minimum 7 items covering water systems, waste diversion, energy efficiency, habitat design, sustainable sourcing, conservation partnerships, climate resilience
    - Enablers Profit: minimum 7 items covering memberships, donor funding, food/retail revenue, dynamic pricing, grants, capital campaigns, operating surplus
    - Outcomes People: items covering guest loyalty, community pride, staff retention, educational impact
    - Outcomes Planet: items covering conservation funding, reduced water use, biodiversity support, reduced environmental footprint
    - Outcomes Profit: items covering revenue growth, donor expansion, operational efficiency, long-term resilience
    - Each narrative must be 2-5 sentences and reference the adjacent layer by name
    - Each collapsed summary must be ≤2 sentences
    - Intro text must be 1-3 sentences, ≤300 characters
    - Concluding statement must reference "Guest Journey", "Enablers", and "Strategic Outcomes" by name
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 6.5, 11.1, 11.2, 11.3, 11.4_

  - [x] 3.2 Create `lib/validate-content.ts` build-time content validation utility
    - Validate all narratives are 2-5 sentences
    - Validate all collapsed summaries are ≤2 sentences
    - Validate all item lists have 3-7 entries
    - Validate intro text is ≤300 characters and 1-3 sentences
    - Validate concluding statement references all three layer names
    - Validate narratives reference adjacent layers
    - Export a `validatePageContent()` function that throws on invalid content
    - _Requirements: 11.1, 11.2, 11.3, 11.4, 3.3, 4.4, 5.4, 6.4_

- [x] 4. Checkpoint - Verify project builds and data layer compiles
  - Ensure `next build` succeeds with zero errors, ask the user if questions arise.

- [x] 5. Static components (Server Components)
  - [x] 5.1 Create `components/animal-icon.tsx` SVG animal silhouette component
    - Implement SVG paths for giraffe, penguin, otter, and elephant silhouettes
    - Accept `animal`, `className`, and `size` props
    - Ensure each silhouette is recognizable at rendered size
    - _Requirements: 7.3, 2.5_

  - [x] 5.2 Create `components/decorative-element.tsx` for watercolor/organic shape accents
    - Implement variants: brush-stroke, organic-blob, leaf-pattern
    - Accept position prop for placement (top-right, bottom-left, center-right)
    - Ensure decorative elements never overlap text content using absolute positioning with z-index management
    - _Requirements: 7.4_

  - [x] 5.3 Create `components/page-header.tsx` with title and centennial branding
    - Display "Cheyenne Mountain Zoo Strategic Story" in serif font
    - Display "100 Years" centennial branding visible without scrolling on ≥1024px viewports
    - Include an animal silhouette accent
    - _Requirements: 7.5, 10.1_

  - [x] 5.4 Create `components/intro-text.tsx` for opening strategic summary
    - Render the intro text (1-3 sentences, ≤300 chars) above the Guest Journey layer
    - Summarize the three-layer strategic flow
    - _Requirements: 11.1_

  - [x] 5.5 Create `components/layer-heading.tsx` for layer titles with decorative elements
    - Display layer name as heading (h2) with serif typography
    - Include decorative accent element
    - Apply staggered entrance animation class based on layer index
    - _Requirements: 1.3, 7.2, 8.3_

  - [x] 5.6 Create `components/narrative-paragraph.tsx` for expanded narrative content
    - Render 2-5 sentence narrative paragraph with proper typography
    - _Requirements: 3.3, 4.4, 5.4, 6.4_

  - [x] 5.7 Create `components/strategic-items-list.tsx` for bulleted strategic items
    - Render list of 3-7 items with labels
    - Each item displayed as a distinct, identifiable entry
    - _Requirements: 3.3, 6.1, 6.2, 6.3_

  - [x] 5.8 Create `components/transition-text.tsx` for connective text between layers
    - Render transition text explaining how one layer connects to the next
    - Reference both layer names
    - _Requirements: 11.2_

  - [x] 5.9 Create `components/concluding-statement.tsx` for final summary
    - Render concluding statement below the Outcomes layer
    - Must reference "Guest Journey", "Enablers", and "Strategic Outcomes" by name
    - _Requirements: 11.4_

- [x] 6. Interactive components (Client Components)
  - [x] 6.1 Create `components/pillar-accordion.tsx` Client Component with shadcn/ui Accordion
    - Use `"use client"` directive
    - Wrap shadcn/ui `<Accordion type="multiple">` to allow multiple sections open simultaneously
    - Render `AccordionItem` for each pillar with unique value keys using layerId
    - Style `AccordionTrigger` with pillar name, subtitle, icon, and accent color bar
    - Style `AccordionContent` with narrative paragraph and strategic items list
    - Apply pillar-specific accent colors consistently
    - Ensure collapsed state shows pillar name + brief summary (≤2 sentences)
    - Ensure expanded state shows narrative + items list
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.6, 2.1, 2.2, 2.3, 2.4_

  - [x] 6.2 Create `components/layer-section.tsx` composing layer heading + pillar accordion
    - Render `LayerHeading` followed by `PillarAccordion` for the 3 pillars
    - Apply staggered entrance animation delay based on layer index (150ms between layers)
    - Wrap in a Card component with subtle shadow and cream background
    - Apply distinct visual separation between layers (min 24px spacing or distinct background)
    - Display as full-width horizontal band
    - _Requirements: 1.1, 1.4, 1.5, 8.3_

- [x] 7. Page composition
  - [x] 7.1 Implement `app/layout.tsx` with fonts, metadata, and global theme
    - Apply Playfair Display and Inter fonts via CSS variables
    - Set page metadata (title, description) for sharing
    - Apply cream background and dark brown text as defaults
    - _Requirements: 7.1, 7.2, 10.4_

  - [x] 7.2 Implement `app/page.tsx` composing all sections into the single-page layout
    - Compose: PageHeader → IntroText → LayerSection(Guest Journey) → TransitionText → LayerSection(Enablers) → TransitionText → LayerSection(Strategic Outcomes) → ConcludingStatement
    - All Sections start in Collapsed_State
    - All three Layers visible on initial render
    - No navigation to other routes
    - _Requirements: 1.1, 1.2, 10.1, 10.4, 10.5_

- [x] 8. Checkpoint - Verify full page renders correctly
  - Ensure `next build` succeeds, all components render, and the page displays the three-layer structure with expand/collapse working. Ask the user if questions arise.

- [x] 9. Animations and transitions
  - [x] 9.1 Implement accordion expand/collapse animations with height and opacity transitions
    - Apply `accordion-down` and `accordion-up` keyframes to AccordionContent
    - Ensure height animates with ease-in-out timing within 300ms
    - Ensure content fades from opacity 0→1 (expand) or 1→0 (collapse) within first 200ms
    - Verify no visible reflow or positional shift of adjacent elements
    - _Requirements: 8.1, 8.2, 8.4, 8.6_

  - [x] 9.2 Implement staggered layer entrance animation on page load
    - Apply `layer-entrance` animation to each LayerSection
    - Stagger with 150ms delay between each layer (0ms, 150ms, 300ms)
    - Use `animation-fill-mode: forwards` so layers remain visible after animation
    - _Requirements: 8.3_

  - [x] 9.3 Verify reduced-motion support disables all animations
    - Confirm the `prefers-reduced-motion: reduce` media query in globals.css applies
    - Verify state changes happen immediately without transition effects
    - Verify no stagger delay when reduced motion is active
    - _Requirements: 8.5_

- [x] 10. Responsive design
  - [x] 10.1 Implement responsive layout for desktop (≥1024px), tablet (768-1023px), and mobile (<768px)
    - Desktop: full layout with decorative elements and centennial branding visible
    - Tablet: single-column, full-width sections, reduced decorative elements
    - Mobile: single-column, 44px minimum touch targets, 16px min body text, 18px min headings
    - Maintain vertical stacking order across all breakpoints
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

  - [x] 10.2 Ensure touch targets meet 44×44px minimum on mobile
    - Add sufficient padding to AccordionTrigger for mobile viewports
    - Verify all interactive elements meet minimum touch target size
    - _Requirements: 9.4_

- [x] 11. Accessibility compliance
  - [x] 11.1 Verify WCAG AA color contrast for all text/background combinations
    - Check all brand color pairings meet 4.5:1 for body text and 3:1 for headings
    - Adjust any failing combinations
    - _Requirements: 7.1_

  - [x] 11.2 Verify semantic HTML structure and ARIA attributes
    - Layers use `<section>` with `aria-labelledby`
    - Headings follow proper hierarchy (h1 → h2 → h3)
    - Radix Accordion provides `aria-expanded`, `aria-controls`, `role="region"` automatically
    - Keyboard navigation works (Tab to focus, Enter/Space to toggle)
    - _Requirements: 3.6_

- [x] 12. Checkpoint - Full build and manual review
  - Ensure `next build` succeeds with zero errors, responsive layout works at all breakpoints, animations are smooth, and accessibility requirements are met. Ask the user if questions arise.

- [ ] 13. Testing
  - [ ]* 13.1 Set up Vitest and React Testing Library test infrastructure
    - Install vitest, @testing-library/react, @testing-library/jest-dom, jsdom
    - Configure vitest.config.ts with jsdom environment
    - Create test setup file
    - _Requirements: 12.4_

  - [ ]* 13.2 Write unit tests for content data validation
    - Test Guest Journey People has ≥5 items covering required topics
    - Test Guest Journey Planet has ≥3 items covering required topics
    - Test Guest Journey Profit has ≥4 items covering required topics
    - Test Enablers layers each have ≥7 items covering required topics
    - Test Outcomes layers have items covering required topics
    - Test all narratives are 2-5 sentences
    - Test all collapsed summaries are ≤2 sentences
    - Test intro text is ≤300 chars and 1-3 sentences
    - Test concluding statement references all three layer names
    - _Requirements: 4.1, 4.2, 4.3, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 11.1, 11.4_

  - [ ]* 13.3 Write unit tests for component rendering
    - Test PageHeader renders title and centennial branding
    - Test LayerSection renders heading and 3 pillar accordions
    - Test PillarAccordion renders collapsed state by default
    - Test PillarAccordion expands on click and shows narrative + items
    - Test TransitionText renders connective text
    - Test ConcludingStatement renders with all layer names
    - _Requirements: 1.2, 1.3, 3.1, 3.2, 11.2, 11.4_

  - [ ]* 13.4 Write property test for data structure integrity
    - **Property 1: Data Structure Integrity**
    - Verify layers array has exactly 3 entries with correct IDs in order
    - Verify each layer has exactly 3 pillars with correct IDs in order
    - **Validates: Requirements 1.1, 2.1**

  - [ ]* 13.5 Write property test for pillar visual identity consistency
    - **Property 2: Pillar Visual Identity Consistency**
    - Verify accent color and icon for each pillar ID is identical across all layers
    - **Validates: Requirements 2.4, 2.5**

  - [ ]* 13.6 Write property test for expanded content validity
    - **Property 5: Expanded Content Validity**
    - Verify all narratives contain 2-5 sentences
    - Verify all item lists contain 3-7 items
    - **Validates: Requirements 3.3, 4.4, 5.4, 6.4**

  - [ ]* 13.7 Write property test for collapsed summary brevity
    - **Property 6: Collapsed Summary Brevity**
    - Verify all collapsed summaries contain ≤2 sentences
    - **Validates: Requirements 4.5, 5.5, 6.5**

  - [ ]* 13.8 Write property test for color contrast WCAG AA compliance
    - **Property 7: Color Contrast WCAG AA Compliance**
    - Compute contrast ratio for all text/background color pairs in the theme
    - Verify ≥4.5:1 for body text and ≥3:1 for headings
    - **Validates: Requirements 7.1**

  - [ ]* 13.9 Write property test for intro text constraints and transition block structure
    - **Property 8: Intro Text Constraints** — verify 1-3 sentences, ≤300 chars
    - **Property 9: Transition Block Structure** — verify exactly 2 transitions connecting correct layers
    - **Validates: Requirements 11.1, 11.2**

  - [ ]* 13.10 Write property test for narrative cross-layer reference and concluding statement
    - **Property 10: Narrative Cross-Layer Reference** — verify each narrative references adjacent layer by name
    - **Property 11: Concluding Statement Completeness** — verify concluding statement contains all 3 layer names
    - **Validates: Requirements 11.3, 11.4**

- [x] 14. Final checkpoint - Production readiness
  - Ensure all tests pass, `next build` succeeds with zero errors, the application is deployable as a static site or server-rendered app via standard Next.js methods. Ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The application uses TypeScript throughout with strict mode enabled
- All content is static — no external API calls or CMS integration needed
- shadcn/ui Accordion handles animation interruption natively via Radix

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4"] },
    { "id": 2, "tasks": ["2.1", "2.2", "2.3"] },
    { "id": 3, "tasks": ["3.1", "3.2"] },
    { "id": 4, "tasks": ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9"] },
    { "id": 5, "tasks": ["6.1", "6.2"] },
    { "id": 6, "tasks": ["7.1", "7.2"] },
    { "id": 7, "tasks": ["9.1", "9.2", "9.3"] },
    { "id": 8, "tasks": ["10.1", "10.2"] },
    { "id": 9, "tasks": ["11.1", "11.2"] },
    { "id": 10, "tasks": ["13.1"] },
    { "id": 11, "tasks": ["13.2", "13.3", "13.4", "13.5", "13.6", "13.7", "13.8", "13.9", "13.10"] }
  ]
}
```
