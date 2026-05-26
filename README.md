# CMZoo Strategic One-Pager

An interactive single-page web application that communicates Cheyenne Mountain Zoo's strategic story to executives and stakeholders. The page presents three horizontal layers — Guest Journey, Enablers, and Strategic Outcomes — each organized by three pillars (People, Planet, Profit) with click-to-expand sections revealing detailed narrative content.

Built for CMZoo's centennial, the design features wildlife photography, organic brushstroke transitions, and watercolor accents that reflect the zoo's brand identity.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui (Accordion, Card, Badge)
- **Typography:** Playfair Display (serif headings) + Inter (sans-serif body)
- **Images:** Next.js Image with Unsplash remote patterns
- **Language:** TypeScript (strict mode)

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Project Structure

```
app/
├── layout.tsx              # Root layout with fonts and metadata
├── page.tsx                # Single page composing all sections
├── globals.css             # Tailwind directives + custom keyframes

components/
├── hero-section.tsx        # Full-bleed hero image with gradient overlay
├── brushstroke-divider.tsx # Organic SVG edge transitions (4 variants)
├── paint-splash.tsx        # Watercolor SVG backgrounds (cream/grey)
├── layer-section.tsx       # Layer container with image + label + pillars
├── pillar-accordion.tsx    # Interactive expand/collapse per pillar
├── layer-heading.tsx       # Layer title with decorative elements
├── intro-text.tsx          # Opening strategic summary
├── transition-text.tsx     # Connective text between layers
├── concluding-statement.tsx # Final summary
├── narrative-paragraph.tsx # Expanded narrative content
├── strategic-items-list.tsx # Bulleted strategic items
├── animal-icon.tsx         # SVG animal silhouette icons
├── decorative-element.tsx  # Organic shape accents
├── page-header.tsx         # Legacy header (replaced by HeroSection)
└── ui/                     # shadcn/ui primitives

lib/
├── data.ts                 # All strategic content (layers, pillars, items)
├── theme.ts                # Brand color tokens and pillar accent mapping
├── fonts.ts                # Font configuration
├── utils.ts                # cn() utility
└── validate-content.ts     # Build-time content validation

next.config.ts              # Image remote patterns (Unsplash)
```

## Visual Design

The application uses several visual techniques inspired by CMZoo's brand:

- **Hero Section** — Full-bleed wildlife photograph (giraffes) with a dark gradient overlay and overlaid title/centennial text
- **Brushstroke Dividers** — Hand-painted SVG edge transitions between every section, with 4 path variants and horizontal flip support
- **Layer Photography** — Each layer features a contextual Unsplash photo with rounded corners, shadow, and an overlapping label card
- **Paint Splash Backgrounds** — Selective watercolor SVG shapes behind layer images (layers 0 and 2 only) in cream and grey variants
- **Enhanced Accordions** — Wider accent bar, elevated shadow on expand, and subtle pillar-colored background tint

## Swapping Placeholder Images

The application uses Unsplash placeholder images. To replace with real CMZoo photography:

1. **Hero image** — Edit `components/hero-section.tsx`, replace the `src` URL in the `<Image>` component
2. **Layer images** — Edit the `layerImages` object in `components/layer-section.tsx`, update the `src` and `alt` for each layer ID (`guest-journey`, `enablers`, `outcomes`)
3. **Local images** — Place files in `public/images/` and reference them as `/images/filename.jpg`. Remove the Unsplash remote pattern from `next.config.ts` if no longer needed
4. **Remote images** — If hosting on a CDN, add the domain to `images.remotePatterns` in `next.config.ts`

## Deployment

The application can be deployed via any standard Next.js hosting:

- **Vercel** — `vercel deploy` or connect the Git repository
- **Static export** — Add `output: 'export'` to `next.config.ts` for static HTML generation
- **Docker / Node.js** — `npm run build && npm start` serves on port 3000

No environment variables, databases, or external APIs are required. All content is embedded in the application.

## Linting

```bash
npm run lint
```
