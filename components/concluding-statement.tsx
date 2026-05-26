import { AnimalIcon } from "@/components/animal-icon"

/**
 * ConcludingStatement - Server Component for the final strategic summary.
 * Renders a concluding statement below the Outcomes layer that references
 * "Guest Journey", "Enablers", and "Strategic Outcomes" by name.
 *
 * Styled as a visually distinct footer area with dark brown background,
 * cream/white text, serif font for emphasis, and a subtle animal silhouette watermark.
 *
 * Requirements: 11.4
 */

interface ConcludingStatementProps {
  text: string;
}

export function ConcludingStatement({ text }: ConcludingStatementProps) {
  return (
    <footer className="relative overflow-hidden bg-brand-brown-900 px-6 py-16 lg:py-20">
      {/* Subtle elephant silhouette watermark */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04]">
        <AnimalIcon animal="elephant" size={280} className="text-brand-cream-200" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <p className="font-serif text-lg leading-relaxed text-brand-cream-100 md:text-xl lg:text-2xl lg:leading-relaxed">
          {text}
        </p>
      </div>
    </footer>
  )
}
