"use client";

import { useState } from "react";
import Image from "next/image";
import { Pillar } from "@/lib/data";
import { pillarIcons } from "@/lib/theme";
import { AnimalIcon } from "@/components/animal-icon";
import { NarrativeParagraph } from "@/components/narrative-paragraph";
import { StrategicItemsList } from "@/components/strategic-items-list";
import { cn } from "@/lib/utils";

interface PillarAccordionProps {
  pillars: Pillar[];
  layerId: string;
}

/** Header background color for each pillar - SOLID opaque colors */
const pillarHeaderBg: Record<Pillar["id"], string> = {
  people: "bg-[#fce5e5]",
  planet: "bg-[#d8eeb8]",
  profit: "bg-[#d8e6f0]",
};

/** Header text color for each pillar */
const pillarHeaderText: Record<Pillar["id"], string> = {
  people: "text-brand-brown-900",
  planet: "text-brand-brown-900",
  profit: "text-brand-brown-900",
};

const pillarBulletColor: Record<Pillar["id"], string> = {
  people: "bg-brand-orange-400",
  planet: "bg-brand-sage-400",
  profit: "bg-brand-brown-700",
};

/** Pillar-specific images */
const pillarImages: Record<string, Record<Pillar["id"], { src: string; alt: string }>> = {
  "guest-journey": {
    people: { src: "https://images.unsplash.com/photo-1503918756811-975bd3397178?w=400&q=80", alt: "Guests enjoying zoo exhibits" },
    planet: { src: "https://images.unsplash.com/photo-1544985361-b420d7a77043?w=400&q=80", alt: "Conservation and nature" },
    profit: { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80", alt: "Food and retail experience" },
  },
  enablers: {
    people: { src: "https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=400&q=80", alt: "Animal care team" },
    planet: { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&q=80", alt: "Sustainable habitat" },
    profit: { src: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80", alt: "Financial planning" },
  },
  outcomes: {
    people: { src: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80", alt: "Community engagement" },
    planet: { src: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&q=80", alt: "Wildlife conservation" },
    profit: { src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80", alt: "Growth and sustainability" },
  },
};

export function PillarAccordion({ pillars, layerId }: PillarAccordionProps) {
  const [expandedPillars, setExpandedPillars] = useState<Set<string>>(new Set());

  const togglePillar = (pillarId: string) => {
    setExpandedPillars((prev) => {
      const next = new Set(prev);
      if (next.has(pillarId)) {
        next.delete(pillarId);
      } else {
        next.add(pillarId);
      }
      return next;
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
      {pillars.map((pillar) => {
        const isExpanded = expandedPillars.has(pillar.id);
        const image = pillarImages[layerId]?.[pillar.id];

        return (
          <div
            key={`${layerId}-${pillar.id}`}
            className="flex flex-col overflow-hidden shadow-sm border border-brand-sage-200 bg-white transition-shadow duration-200 hover:shadow-md"
          >
            {/* Image area with overlapping header card */}
            <button
              onClick={() => togglePillar(pillar.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  togglePillar(pillar.id);
                }
              }}
              className="relative w-full text-left"
              aria-expanded={isExpanded}
              aria-controls={`${layerId}-${pillar.id}-content`}
            >
              {/* Main image */}
              {image && (
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Overlapping header card - pinned to top-left corner of image */}
              <div
                className={cn(
                  "absolute top-0 left-0 z-10 max-w-[75%] px-4 py-3",
                  pillarHeaderBg[pillar.id]
                )}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn("font-sans text-xs font-bold uppercase tracking-wider", pillarHeaderText[pillar.id])}>
                    {pillar.name}
                  </span>
                  <span className="text-brand-brown-700" aria-hidden="true">⟶</span>
                </div>
                <p className="text-xs leading-relaxed text-brand-brown-800">
                  {pillar.collapsedSummary}
                </p>
              </div>
            </button>

            {/* View more indicator */}
            <div className="flex items-center justify-center gap-1 py-2 text-xs font-semibold uppercase tracking-wider text-brand-orange-500 border-t border-brand-sage-100 cursor-pointer hover:bg-brand-cream-100 transition-colors"
              onClick={() => togglePillar(pillar.id)}
            >
              {isExpanded ? "View less" : "View more"} <span aria-hidden="true">{isExpanded ? "↑" : "↓"}</span>
            </div>

            {/* Expanded content */}
            <div
              id={`${layerId}-${pillar.id}-content`}
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
              )}
            >
              <div className="p-4 lg:p-5 space-y-3 border-t border-brand-sage-100">
                <div className="flex items-center gap-2 mb-2">
                  <AnimalIcon
                    animal={pillarIcons[pillar.id]}
                    size={20}
                    className="text-brand-brown-700"
                  />
                  <span className="font-serif text-base font-bold text-brand-brown-900">
                    {pillar.subtitle}
                  </span>
                </div>
                <NarrativeParagraph text={pillar.narrative} className="text-xs" />
                <StrategicItemsList
                  items={pillar.items}
                  accentColor={pillarBulletColor[pillar.id]}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
