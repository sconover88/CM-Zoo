import Image from "next/image";
import { Pillar } from "@/lib/data";
import { brandColors } from "@/lib/theme";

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
  return (
    <div className="space-y-16">
      {pillars.map((pillar) => {
        const heroImage = pillarHeroImages[pillar.id];
        const overview = pillarOverviews[pillar.id];
        const nameColor = pillarNameColors[pillar.id];

        return (
          <section key={pillar.id} className="space-y-8">
            {/* Mini hero: image + pillar name & overview */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
              {/* Image */}
              <div className="relative w-full md:w-[280px] lg:w-[340px] shrink-0 aspect-[4/3] md:aspect-auto md:min-h-[200px] overflow-hidden">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover"
                />
              </div>

              {/* Text content */}
              <div className="flex flex-col justify-center py-2">
                <h3
                  className="font-sans text-2xl md:text-3xl font-bold uppercase tracking-wide"
                  style={{ color: nameColor }}
                >
                  {pillar.name}
                </h3>
                <p className="mt-3 text-base md:text-lg leading-relaxed text-brand-brown-800">
                  {overview}
                </p>
              </div>
            </div>

            {/* Individual item modules grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {pillar.items.map((item) => (
                <div
                  key={item.id}
                  className="border border-brand-sage-200 bg-white p-4 lg:p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
                >
                  <p className="font-sans text-sm font-bold text-brand-brown-900 leading-snug">
                    {item.label}
                  </p>
                  {item.description && (
                    <p className="mt-2 text-xs leading-relaxed text-brand-brown-700/80">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
