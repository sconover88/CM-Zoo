"use client";

import Image from "next/image";

const LAYERS = [
  {
    id: "people",
    label: "People",
    subtitle: "Guest Experience",
    src: "/layer-people.png",
    accent: "#9ACB6F",
    textColor: "#016744",
    href: null,
    clickable: false,
  },
  {
    id: "profit",
    label: "Profit",
    subtitle: "Financial Sustainability",
    src: "/layer-profit.png",
    accent: "#9AAEC6",
    textColor: "#012b1c",
    href: null,
    clickable: false,
  },
  {
    id: "planet",
    label: "Planet",
    subtitle: "Conservation Impact",
    src: "/layer-planet.png",
    accent: "#016744",
    textColor: "#f7f7f5",
    href: null,
    clickable: false,
  },
  {
    id: "all",
    label: "All",
    subtitle: "Integrated Strategy",
    src: "/layer-all.png",
    accent: "#E9ED62",
    textColor: "#012b1c",
    href: null,
    clickable: false,
  },
] as const;

export function FrameworkDiagram() {
  return (
    <section
      className="w-full bg-brand-cream-50 border-b border-brand-sage-100 px-4 pt-[100px] pb-16"
      aria-label="People Planet Profit strategic framework layers"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-0">
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-brand-sage-600 mb-1.5">
            The Framework
          </p>
          <h2 className="font-serif text-2xl font-bold text-brand-brown-900">
            People Planet Profit Strategic Framing
          </h2>
          <p className="mt-4 mx-auto max-w-xl font-sans text-sm text-brand-brown-700 leading-relaxed">
            We believe in applying the strategic planning lifecycle to a framework that best fits the need of
            each organization. For Cheyenne Mountain Zoo, we will apply the lifecycle to a triple-bottom-line
            strategic framing focused on People-Planet-Profit. This framing aligns mission-driven impact with
            operational and financial sustainability&mdash;an approach particularly well suited to modern
            zoological institutions.
          </p>
        </div>

        {/* Layer stack */}
        <div className="mt-[80px] flex flex-col gap-6">
          {LAYERS.map((layer) => {
            const card = (
              <div
                className="relative w-full rounded-2xl overflow-hidden shadow-md group"
                style={{ border: `3px solid ${layer.accent}` }}
              >
                {/* Image */}
                <div className="relative w-full" style={{ aspectRatio: "16/7" }}>
                  <Image
                    src={layer.src}
                    alt={`${layer.label} layer — ${layer.subtitle}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 1024px"
                  />
                </div>

                {/* Label badge */}
                <div
                  className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full shadow"
                  style={{ backgroundColor: layer.accent }}
                >
                  <span
                    className="font-sans text-xs font-bold uppercase tracking-widest"
                    style={{ color: layer.textColor }}
                  >
                    {layer.label}
                  </span>
                  <span
                    className="font-sans text-xs opacity-75"
                    style={{ color: layer.textColor }}
                  >
                    {layer.subtitle}
                  </span>
                </div>
              </div>
            );

            return <div key={layer.id}>{card}</div>;
          })}
        </div>

        <p className="text-center font-sans text-xs text-brand-sage-600 mt-6" aria-hidden="true">
          Each layer represents a dimension of the People-Planet-Profit framework
        </p>
      </div>
    </section>
  );
}
