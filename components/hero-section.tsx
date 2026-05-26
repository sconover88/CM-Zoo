import Image from "next/image";

interface HeroSectionProps {
  title: string;
  centennialText: string;
}

/**
 * HeroSection - Full-bleed hero with a wildlife image and overlaid text.
 * Replaces the PageHeader with a large background image, semi-transparent
 * dark gradient, and the title + centennial branding overlaid.
 * Uses Next.js Image with `fill` and `preload` for LCP optimization.
 */
export function HeroSection({ title, centennialText }: HeroSectionProps) {
  return (
    <header className="relative w-full h-[50vh] min-h-[360px] max-h-[560px] overflow-hidden">
      {/* Background image */}
      <Image
        src="https://images.unsplash.com/photo-1534567153574-2b12153a87f0?w=1920&q=80"
        alt="Giraffes at Cheyenne Mountain Zoo"
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-brown-900/80 via-brand-brown-800/40 to-transparent" />

      {/* Text content overlaid */}
      <div className="absolute inset-0 flex flex-col justify-end px-6 pb-10 lg:pb-14">
        <div className="mx-auto w-full max-w-5xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-orange-400 lg:text-base drop-shadow-sm">
            {centennialText}
          </p>
          <h1 className="font-serif text-3xl font-bold text-brand-cream-50 md:text-4xl lg:text-5xl drop-shadow-md">
            {title}
          </h1>
        </div>
      </div>
    </header>
  );
}
