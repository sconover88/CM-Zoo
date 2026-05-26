# Requirements Document

## Introduction

The CMZoo Strategic One-Pager is an interactive, single-page web application that communicates Cheyenne Mountain Zoo's strategic story to executives and stakeholders. The application presents three horizontal layers (Guest Journey, Enablers, Strategic Outcomes) stacked vertically, each containing three thematic pillars (People, Planet, Profit). Users explore the strategic narrative by clicking and expanding sections to reveal detailed content, creating a cohesive story that flows from what guests experience, to what enables that experience, to the outcomes it drives. Built with Next.js, Tailwind CSS, and shadcn/ui, the application is shared as a link and designed to feel polished and intuitive for non-technical executive audiences.

## Glossary

- **Application**: The CMZoo Strategic One-Pager single-page web application
- **Layer**: One of three horizontal content bands stacked vertically on the page (Guest Journey, Enablers, Strategic Outcomes)
- **Pillar**: One of three thematic categories (People, Planet, Profit) that organize content within each Layer
- **Section**: A clickable content block representing one Pillar within one Layer (9 total Sections across the page)
- **Expanded_State**: The state of a Section after a user clicks it, revealing detailed narrative content and specific items
- **Collapsed_State**: The default state of a Section showing only a summary title and brief description
- **Guest_Journey_Layer**: The topmost Layer showing what visitors experience at the zoo
- **Enablers_Layer**: The middle Layer showing behind-the-scenes operations that support the guest experience
- **Outcomes_Layer**: The bottom Layer showing strategic impact and results
- **Renderer**: The Next.js application component responsible for rendering page content and managing layout
- **Animation_Engine**: The system responsible for smooth transitions between Collapsed_State and Expanded_State
- **Navigation_System**: The system responsible for scroll behavior and section anchoring
- **Brand_Theme**: The visual design system approximating Cheyenne Mountain Zoo's brand identity

## Requirements

### Requirement 1: Three-Layer Vertical Layout

**User Story:** As a stakeholder, I want to see the strategic story organized in three distinct horizontal layers stacked vertically, so that I can understand the flow from guest experience to enablers to outcomes.

#### Acceptance Criteria

1. THE Renderer SHALL display exactly three Layers stacked vertically in the order: Guest_Journey_Layer (top), Enablers_Layer (middle), Outcomes_Layer (bottom)
2. WHEN the page first renders interactive content, THE Renderer SHALL display all three Layers with their Sections in Collapsed_State
3. THE Renderer SHALL display each Layer with a heading using the exact text: "Guest Journey" for Guest_Journey_Layer, "Enablers" for Enablers_Layer, and "Strategic Outcomes" for Outcomes_Layer
4. THE Renderer SHALL visually distinguish each Layer from adjacent Layers using a minimum vertical spacing of 24px between Layers or a distinct background color per Layer
5. THE Renderer SHALL display each Layer as a full-width horizontal band spanning the available viewport width

### Requirement 2: Pillar Organization Within Layers

**User Story:** As a stakeholder, I want each layer to be organized by the three pillars (People, Planet, Profit), so that I can see how each thematic area contributes at every level of the strategy.

#### Acceptance Criteria

1. THE Renderer SHALL display exactly three Sections within each Layer, ordered top-to-bottom as People first, Planet second, Profit third
2. THE Renderer SHALL arrange Sections as vertically stacked sub-sections within each Layer, separated by visible spacing or dividers, not as three side-by-side columns
3. THE Renderer SHALL label each Section with its Pillar name and a subtitle that identifies the Layer-specific theme (guest experience touchpoints for Guest_Journey_Layer, operational capabilities for Enablers_Layer, measurable results for Outcomes_Layer)
4. THE Renderer SHALL apply a distinct visual accent color to each Pillar, and that color SHALL remain consistent for the same Pillar across all three Layers
5. THE Renderer SHALL display an icon alongside each Pillar label that is unique per Pillar and consistent across all three Layers

### Requirement 3: Section Expand and Collapse Interaction

**User Story:** As an executive, I want to click on any section to expand it and see detailed content, so that I can explore areas of interest without being overwhelmed by information.

#### Acceptance Criteria

1. WHEN a user clicks on a Section in Collapsed_State, THE Application SHALL transition that Section to Expanded_State
2. WHEN a user clicks on a Section in Expanded_State, THE Application SHALL transition that Section back to Collapsed_State
3. WHILE a Section is in Expanded_State, THE Renderer SHALL display a narrative paragraph and a list of 3 to 7 strategic items for that Section
4. THE Application SHALL allow any number of Sections (up to all 9) to be in Expanded_State simultaneously
5. WHEN a Section transitions between states, THE Animation_Engine SHALL animate the transition using an ease-in-out timing function with a duration between 200ms and 400ms
6. WHEN a Section receives focus and the user presses Enter or Space, THE Application SHALL toggle that Section between Collapsed_State and Expanded_State

### Requirement 4: Guest Journey Layer Content

**User Story:** As a stakeholder, I want to see the guest touchpoints organized by pillar, so that I understand what visitors experience and how it connects to our strategic themes.

#### Acceptance Criteria

1. WHILE the Guest_Journey_Layer People Section is in Expanded_State, THE Renderer SHALL display a list of touchpoint items covering: ticketing, giraffe feeding, exhibits, educational moments, and guest services (minimum 5 items)
2. WHILE the Guest_Journey_Layer Planet Section is in Expanded_State, THE Renderer SHALL display a list of touchpoint items covering: conservation storytelling, habitat exhibits, and sustainability-visible touchpoints (minimum 3 items)
3. WHILE the Guest_Journey_Layer Profit Section is in Expanded_State, THE Renderer SHALL display a list of touchpoint items covering: donor/member touchpoints, events, food and retail, and revenue-generating experiences (minimum 4 items)
4. WHILE a Guest_Journey_Layer Section is in Expanded_State, THE Renderer SHALL display a narrative paragraph of 2 to 5 sentences describing the guest experience for that Pillar
5. WHILE a Guest_Journey_Layer Section is in Collapsed_State, THE Renderer SHALL display the Pillar name and a brief summary description of no more than 2 sentences indicating the scope of guest touchpoints within that Pillar

### Requirement 5: Enablers Layer Content

**User Story:** As a stakeholder, I want to see what happens behind the scenes to enable the guest experience, so that I understand the operational foundation of our strategy.

#### Acceptance Criteria

1. WHILE the Enablers_Layer People Section is in Expanded_State, THE Renderer SHALL display a list of enabler items covering: staff culture, workforce effectiveness, docent training, animal care, guest services operations, leadership development, and volunteer engagement (minimum 7 items)
2. WHILE the Enablers_Layer Planet Section is in Expanded_State, THE Renderer SHALL display a list of enabler items covering: water systems, waste diversion, energy efficiency, habitat design, sustainable sourcing, conservation partnerships, and climate resilience (minimum 7 items)
3. WHILE the Enablers_Layer Profit Section is in Expanded_State, THE Renderer SHALL display a list of enabler items covering: memberships, donor funding, food and retail revenue, dynamic pricing, grants, capital campaigns, and operating surplus (minimum 7 items)
4. WHILE an Enablers_Layer Section is in Expanded_State, THE Renderer SHALL display a narrative paragraph of 2 to 5 sentences explaining how those enablers support the guest experience
5. WHILE an Enablers_Layer Section is in Collapsed_State, THE Renderer SHALL display the Pillar name and a brief summary description of no more than 2 sentences indicating the scope of operational enablers within that Pillar

### Requirement 6: Strategic Outcomes Layer Content

**User Story:** As a stakeholder, I want to see the measurable outcomes and impact of our strategy, so that I understand the results we are driving toward.

#### Acceptance Criteria

1. WHILE the Outcomes_Layer People Section is in Expanded_State, THE Renderer SHALL display a list of individually labeled strategic outcome items covering: guest loyalty, community pride, staff retention, and educational impact, with each item presented as a distinct, identifiable entry
2. WHILE the Outcomes_Layer Planet Section is in Expanded_State, THE Renderer SHALL display a list of individually labeled strategic outcome items covering: conservation funding, reduced water use, biodiversity support, and reduced environmental footprint, with each item presented as a distinct, identifiable entry
3. WHILE the Outcomes_Layer Profit Section is in Expanded_State, THE Renderer SHALL display a list of individually labeled strategic outcome items covering: revenue growth, donor expansion, operational efficiency, and long-term resilience, with each item presented as a distinct, identifiable entry
4. WHILE an Outcomes_Layer Section is in Expanded_State, THE Renderer SHALL display a narrative paragraph of 2 to 5 sentences describing the strategic outcomes for that Pillar, including reference to the measurable impact those outcomes represent
5. WHILE an Outcomes_Layer Section is in Collapsed_State, THE Renderer SHALL display the Pillar name and a contextual subtitle summarizing the outcomes theme without showing the detailed list items or narrative paragraph

### Requirement 7: Brand-Aligned Visual Design

**User Story:** As a consultant delivering this to CMZoo leadership, I want the application to approximate Cheyenne Mountain Zoo's brand identity, so that it feels authentic and professional.

#### Acceptance Criteria

1. THE Brand_Theme SHALL use a color palette consisting of sage/olive greens, warm cream/beige backgrounds, dark brown/charcoal text colors, and orange accent colors for interactive elements, ensuring all text-to-background color combinations meet WCAG 2.1 AA minimum contrast ratio of 4.5:1 for body text and 3:1 for headings
2. THE Brand_Theme SHALL apply serif typography for headings and sans-serif typography for body text, with headings visually distinguished from body text by a minimum difference of 8px in font size
3. THE Brand_Theme SHALL display at least one animal silhouette icon (from the set: giraffe, penguin, otter, elephant) as a visual accent within each Layer, with each silhouette recognizable as the intended animal at its rendered size
4. THE Brand_Theme SHALL use earthy, natural visual textures such as watercolor brush strokes or organic shapes as decorative elements, positioned so that no decorative element overlaps or reduces the legibility of text content
5. THE Brand_Theme SHALL display the "100 Years" centennial branding as a visual element in the page header area, visible without scrolling on viewports of 1024px width and above
6. THE Brand_Theme SHALL render a full-bleed hero image with a dark gradient overlay (from transparent to dark brown at 80% opacity) and overlaid title and centennial text, replacing a solid-color header
7. THE Brand_Theme SHALL render organic, hand-painted SVG brushstroke dividers between every major content section, using at least 4 visual variants with horizontal flip support to avoid repetition
8. THE Brand_Theme SHALL display a prominent photograph within each Layer section, with rounded corners, a drop shadow, and an overlapping label card showing the layer name in the CMZoo "Custom Experiences" card style
9. THE Brand_Theme SHALL render watercolor/paint splash SVG backgrounds behind selected layer images (not all layers), using cream and grey color variants positioned offset from the image to create depth

### Requirement 8: Smooth Animations and Transitions

**User Story:** As a non-technical executive, I want interactions to feel smooth and polished, so that the experience feels professional and intuitive.

#### Acceptance Criteria

1. WHEN a Section transitions from Collapsed_State to Expanded_State, THE Animation_Engine SHALL animate the height change using an ease-in-out timing function without causing visible reflow or positional shift of adjacent elements
2. WHEN a Section transitions between states, THE Animation_Engine SHALL fade the Section content from opacity 0 to 1 (expanding) or 1 to 0 (collapsing) within the first 200ms of the transition
3. WHEN the page first loads, THE Animation_Engine SHALL apply a staggered entrance animation to each Layer appearing sequentially from top to bottom with a delay of 150ms between each Layer's entrance
4. THE Animation_Engine SHALL complete all transition animations within 400ms measured from the triggering user interaction to the final rendered frame
5. IF the user's operating system or browser has a reduced-motion accessibility preference enabled, THEN THE Animation_Engine SHALL disable all animations and apply state changes immediately without transition effects
6. IF a user clicks a Section while a transition animation is already in progress on that Section, THEN THE Animation_Engine SHALL complete or reverse the current animation to the target state without queueing multiple animations

### Requirement 9: Responsive Design

**User Story:** As a stakeholder viewing this on different devices, I want the layout to adapt to my screen size, so that the content is readable on desktop, tablet, and mobile.

#### Acceptance Criteria

1. WHILE the viewport width is 1024px or above, THE Renderer SHALL display the full three-layer layout as defined in Requirement 1
2. WHILE the viewport width is between 768px and 1023px, THE Renderer SHALL display all content in a single-column layout with the same three-layer structure and Sections at full readable width
3. WHILE the viewport width is below 768px, THE Renderer SHALL stack all content in a single-column layout with touch targets meeting the minimum size defined in criterion 4
4. WHILE the viewport width is below 768px, THE Renderer SHALL ensure all interactive touch targets are a minimum of 44px by 44px
5. THE Renderer SHALL maintain a minimum body text size of 16px and a minimum heading text size of 18px across all viewport widths

### Requirement 10: Single-Page Shareable Application

**User Story:** As a consultant, I want to share this as a single link that loads the complete experience, so that executives can access it without any setup or navigation.

#### Acceptance Criteria

1. THE Application SHALL render all content on a single page without requiring navigation to other routes
2. THE Application SHALL load and display initial content within 3 seconds on a 25 Mbps download connection with no browser cache
3. THE Application SHALL function as a static or server-rendered page accessible via a single URL without requiring authentication, login, or installation of additional software or browser plugins
4. WHEN a user shares the Application URL, THE Application SHALL display the same initial state for all recipients, with all Sections in Collapsed_State and all three Layers visible
5. THE Application SHALL not depend on client-specific state such as cookies, local storage, or session data to render the initial page content

### Requirement 11: Strategic Narrative Flow

**User Story:** As a stakeholder, I want the content to tell a cohesive story connecting guest experience to enablers to outcomes, so that I understand how the strategy fits together.

#### Acceptance Criteria

1. THE Renderer SHALL display introductory text (1 to 3 sentences, maximum 300 characters) at the top of the page, above the Guest_Journey_Layer, summarizing the three-layer strategic flow from guest experience through enablers to strategic outcomes
2. THE Renderer SHALL display exactly two transitional text blocks: one between the Guest_Journey_Layer and the Enablers_Layer explaining how guest experiences lead to operational enablers, and one between the Enablers_Layer and the Outcomes_Layer explaining how enablers drive strategic outcomes
3. WHILE any Section is in Expanded_State, THE Renderer SHALL display narrative content within that Section that includes at least one explicit reference to the Layer directly above or below it by name
4. THE Renderer SHALL display a concluding statement at the bottom of the page, below the Outcomes_Layer, that references all three Layers by name (Guest Journey, Enablers, Strategic Outcomes) and summarizes their connection

### Requirement 12: Technology Stack Compliance

**User Story:** As a developer, I want the application built with Next.js, Tailwind CSS, and shadcn/ui, so that it uses modern, maintainable technology.

#### Acceptance Criteria

1. THE Application SHALL be built using Next.js version 14 or later with the App Router architecture
2. THE Application SHALL use Tailwind CSS for all styling, with no additional CSS frameworks or CSS-in-JS libraries
3. THE Application SHALL use shadcn/ui components for interactive UI elements including accordions and cards
4. THE Application SHALL produce a successful build via the `next build` command with zero errors
5. THE Application SHALL be deployable as a static site or server-rendered application via standard Next.js deployment methods

### Requirement 13: Visual Imagery and Photography

**User Story:** As a stakeholder, I want the application to feature compelling wildlife and zoo photography throughout the page, so that the strategic content feels grounded in the real CMZoo experience.

#### Acceptance Criteria

1. THE Application SHALL display a full-bleed hero section at the top of the page featuring wildlife photography (sourced from Unsplash or replaced with CMZoo originals), with a gradient overlay transitioning from transparent at the top to dark brown at 80% opacity at the bottom, and the page title and centennial text overlaid on the image
2. THE Application SHALL display a layer-specific photograph within each of the three Layer sections, with each image contextually relevant to the layer theme (e.g., family/guest imagery for Guest Journey, animal care for Enablers, wildlife portrait for Outcomes)
3. THE Application SHALL render watercolor/paint splash decorative SVG backgrounds behind layer images on selected layers only (layers at index 0 and 2), using a cream variant on one and a grey variant on the other, positioned offset from the image to create visual depth without obscuring content
4. THE Application SHALL render organic brushstroke SVG dividers between every major content section (after the hero, between layers, and before the concluding statement), using at least 4 distinct path variants with horizontal flip support to prevent visual repetition
5. THE Application SHALL configure Next.js remote image patterns to allow loading images from `images.unsplash.com` for placeholder photography
6. WHEN layer images are displayed, THE Renderer SHALL present each image with rounded corners (border-radius), a drop shadow, and an overlapping label card positioned at the bottom-left of the image showing the layer name in serif bold text on a white background with a subtle border
