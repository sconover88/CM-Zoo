"use client";

import Image from "next/image";
import { Pillar } from "@/lib/data";
import { brandColors } from "@/lib/theme";
import { useInteraction } from "@/lib/interaction-context";
import { cn } from "@/lib/utils";

interface EnablersPillarSectionProps {
  pillars: Pillar[];
}

/** Pillar hero images from Unsplash */
const pillarHeroImages: Record<Pillar["id"], { src: string; alt: string }> = {
  people: {
    src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
    alt: "Team of people working together",
  },
  planet: {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80",
    alt: "Lush forest representing environmental stewardship",
  },
  profit: {
    src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
    alt: "Financial charts representing sustainable revenue",
  },
};

/** Short overview text for each pillar */
const pillarOverviews: Record<Pillar["id"], string> = {
  people: "Our team powers every guest moment through culture, training, and care.",
  planet: "Operational systems that reduce our footprint and advance conservation.",
  profit: "Diversified revenue streams funding the mission sustainably.",
};

/** Accent color values for pillar names */
const pillarNameColors: Record<Pillar["id"], string> = {
  people: brandColors.orange[500],
  planet: brandColors.sage[500],
  profit: brandColors.brown[700],
};

export function EnablersPillarSection({ pillars }: EnablersPillarSectionProps) {
  const { activeId, highlightedIds, activate, deactivate } = useInteraction();
  const hasActive = highlightedIds.size > 0;
  return (
    <div className="space-y-20">
      {pillars.map((pillar, pillarIndex) => {
        const heroImage = pillarHeroImages[pillar.id];
        const overview = pillarOverviews[pillar.id];
        const nameColor = pillarNameColors[pillar.id];
        const imageOnRight = pillarIndex % 2 === 1;

        return (
          <section key={pillar.id} className="space-y-0">
            {/* Large horizontal layout: image on one side, all content on the other */}
            <div className={`flex flex-col md:flex-row gap-0 items-stretch ${imageOnRight ? "md:flex-row-reverse" : ""}`}>
              {/* Large image - takes up half the width */}
              <div className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[450px] overflow-hidden">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Content side - pillar name, overview, and all items listed */}
              <div className="w-full md:w-1/2 bg-white p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                <h3
                  className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-wide"
                  style={{ color: nameColor }}
                >
                  {pillar.name}
                </h3>
                <p className="mt-3 text-sm md:text-base leading-relaxed text-brand-brown-800">
                  {overview}
                </p>

                {/* Items listed vertically with interaction */}
                <div className="mt-6 space-y-4">
                  {pillar.items.map((item) => {
                    const isItemActive = activeId === item.id;
                    const isHighlighted = highlightedIds.has(item.id);
                    const isDimmed = hasActive && !isHighlighted;

                    return (
                      <div
                        key={item.id}
                        onMouseEnter={() => activate(item.id)}
                        onMouseLeave={() => deactivate()}
                        onFocus={() => activate(item.id)}
                        onBlur={() => deactivate()}
                        tabIndex={0}
                        role="button"
                        aria-label={item.label}
                        className={cn(
                          "border-l-2 pl-4 rounded-r cursor-default transition-all duration-200",
                          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-orange-400",
                          isItemActive
                            ? "border-brand-orange-400 bg-brand-cream-100"
                            : isHighlighted
                            ? "border-brand-orange-400/60 bg-brand-cream-100/60"
                            : "border-brand-sage-200",
                          isDimmed && "opacity-25",
                        )}
                      >
                        <p className="font-sans text-sm font-bold text-brand-brown-900">
                          {item.label}
                        </p>
                        {item.description && (
                          <p className="mt-1 text-xs leading-relaxed text-brand-brown-800">
                            {item.description}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
