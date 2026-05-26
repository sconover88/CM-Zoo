import Image from "next/image";
import { Layer } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { LayerHeading } from "@/components/layer-heading";
import { PillarAccordion } from "@/components/pillar-accordion";
import { EnablersPillarSection } from "@/components/enablers-pillar-section";
import { DecorativeElement } from "@/components/decorative-element";
import { PaintSplash } from "@/components/paint-splash";
import { BrushstrokeDivider } from "@/components/brushstroke-divider";
import { JourneyTrailMap } from "@/components/journey-trail-map";
import { JourneyStepper } from "@/components/journey-stepper";

interface LayerSectionProps {
  layer: Layer;
  index: number; // 0, 1, 2 for stagger
}

const decorativeVariants: Array<"brush-stroke" | "organic-blob" | "leaf-pattern"> = [
  "brush-stroke",
  "organic-blob",
  "leaf-pattern",
];

const decorativePositions: Array<"top-right" | "bottom-left" | "center-right"> = [
  "top-right",
  "center-right",
  "bottom-left",
];

/** Hero image configuration for enablers and outcomes layers */
const layerHeroImages: Record<string, { src: string; alt: string; subtitle: string }> = {
  enablers: {
    src: "https://images.unsplash.com/photo-1503918756811-975bd3397178?w=1920&q=80",
    alt: "Wide view of zoo grounds with visitors and staff among animal habitats",
    subtitle: "A dedicated team of professionals and operational systems work together to make every guest moment possible.",
  },
  outcomes: {
    src: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1920&q=80",
    alt: "Giraffe close-up portrait representing measurable impact",
    subtitle: "Our strategy drives results — from growing conservation funding to strengthening community connections for the next century.",
  },
};

/** Paint splash config - only on index 0 (guest journey) */
const splashConfig: Record<number, { variant: "cream" | "grey"; position: "left" | "right" } | null> = {
  0: { variant: "cream", position: "right" },
  1: null,
  2: null,
};

export function LayerSection({ layer, index }: LayerSectionProps) {
  const headingId = `layer-heading-${layer.id}`;
  const splash = splashConfig[index];
  const heroImage = layerHeroImages[layer.id];

  // Enablers and Outcomes get the full-width hero treatment
  if (heroImage) {
    return (
      <section
        aria-labelledby={headingId}
        className="w-full animate-layer-entrance opacity-0"
        style={{ animationDelay: `${index * 150}ms` }}
      >
        {/* Full-width hero image with subtle fade at top and bottom edges only */}
        <div className="relative w-full h-[80vh] min-h-[600px] max-h-[900px] overflow-visible">
          {/* Background image */}
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />

            {/* Top fade: very short cream fade at the very top edge */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-brand-cream-50 to-transparent" />

            {/* Bottom fade: cream fade at the bottom edge (enablers) */}
            {index === 1 && (
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-brand-cream-50 to-transparent" />
            )}
          </div>

          {/* Bottom: brushstroke SVG for outcomes only */}
          {index === 2 && (
            <div className="absolute -bottom-32 left-0 right-0 z-10">
              <BrushstrokeDivider variant={4} flip />
            </div>
          )}

          {/* Text content in the faded top area */}
          <div className="absolute inset-0 flex flex-col justify-start px-6 pt-8 md:pt-12 lg:pt-14">
            <div className="mx-auto w-full max-w-5xl">
              <div id={headingId}>
                <LayerHeading name={layer.name} index={index} />
              </div>
              <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-brand-brown-800">
                {heroImage.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Pillar cards below the hero */}
        <Card className="relative w-full overflow-hidden bg-brand-cream-50 shadow-sm">
          <CardContent className="relative z-10 space-y-6 px-6 py-8 md:px-8 lg:px-10">
            {layer.id === "enablers" ? (
              <EnablersPillarSection pillars={layer.pillars} />
            ) : (
              <PillarAccordion pillars={layer.pillars} layerId={layer.id} />
            )}
          </CardContent>

          <DecorativeElement
            variant={decorativeVariants[index]}
            position={decorativePositions[index]}
            className="hidden md:block opacity-50"
          />
        </Card>
      </section>
    );
  }

  // Guest Journey layer: interactive journey maps
  return (
    <section
      aria-labelledby={headingId}
      className="w-full animate-layer-entrance opacity-0"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <Card className="relative w-full overflow-hidden bg-brand-cream-50 shadow-sm">
        <CardContent className="relative z-10 space-y-6 px-6 py-8 md:px-8 lg:px-10">
          <div id={headingId}>
            <LayerHeading name={layer.name} index={index} />
          </div>

          <div className="relative mb-10 space-y-8">
            {/* Paint splash behind journey maps */}
            {splash && (
              <PaintSplash variant={splash.variant} position={splash.position} />
            )}

            {/* Option A: Trail Path */}
            <div className="relative z-10">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-brown-700/50 mb-3">
                Option A: Trail Path
              </p>
              <div className="border border-brand-sage-200 bg-white p-4 md:p-6 shadow-sm">
                <JourneyTrailMap />
              </div>
            </div>

            {/* Option B: Stepper */}
            <div className="relative z-10">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-brown-700/50 mb-3">
                Option B: Stepper
              </p>
              <div className="border border-brand-sage-200 bg-white p-4 md:p-6 shadow-sm">
                <JourneyStepper />
              </div>
            </div>
          </div>

          <PillarAccordion pillars={layer.pillars} layerId={layer.id} />
        </CardContent>

        <DecorativeElement
          variant={decorativeVariants[index]}
          position={decorativePositions[index]}
          className="hidden md:block opacity-50"
        />
      </Card>
    </section>
  );
}
