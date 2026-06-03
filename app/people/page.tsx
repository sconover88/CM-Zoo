import Link from "next/link";
import { pageContent } from "@/lib/data";
import { LayerSection } from "@/components/layer-section";
import { PersonaCard } from "@/components/persona-card";
import { JourneyMapSection } from "@/components/journey-map-section";

/**
 * People page — persona, journey map, and interactive Guest Journey orbs.
 */
export default function PeoplePage() {
  return (
    <main className="min-h-screen">
      {/* Page header — below sticky nav */}
      <div className="pt-16 bg-brand-cream-50 border-b border-brand-sage-100">
        <div className="mx-auto max-w-5xl px-6 py-6 flex items-center gap-4">
          <Link
            href="/"
            className="text-sm font-semibold text-brand-sage-600 hover:text-brand-brown-900 transition-colors shrink-0"
          >
            ← Framework
          </Link>
          <span className="text-brand-sage-300" aria-hidden="true">|</span>
          <h1 className="font-serif text-2xl font-bold text-brand-brown-900">
            People — Guest Journey
          </h1>
        </div>
      </div>

      {/* Persona */}
      <div className="mx-auto max-w-5xl px-6 py-10">
        <PersonaCard />
      </div>

      {/* 100 px spacer */}
      <div className="h-[100px]" aria-hidden="true" />

      {/* Journey Map */}
      <div className="mx-auto max-w-5xl px-6 pb-16">
        <JourneyMapSection />
      </div>

      {/* Guest Journey interactive orbs */}
      <LayerSection layer={pageContent.layers[0]} index={0} />
    </main>
  );
}

