import { AnimalIcon } from "@/components/animal-icon"

interface PageHeaderProps {
  title: string
  centennialText: string
}

export function PageHeader({ title, centennialText }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden bg-brand-brown-800 px-6 py-10 lg:py-14">
      {/* Giraffe silhouette decorative accent - positioned right side, hidden on mobile */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10 lg:right-12 hidden md:block">
        <AnimalIcon animal="giraffe" size={120} className="text-brand-cream-200" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Centennial branding - visible without scrolling on ≥1024px */}
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-orange-400 lg:text-base">
          {centennialText}
        </p>

        {/* Title in serif font */}
        <h1 className="font-serif text-2xl font-bold text-brand-cream-50 md:text-3xl lg:text-4xl">
          {title}
        </h1>
      </div>
    </header>
  )
}
