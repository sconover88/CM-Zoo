/**
 * IntroText - Server Component for the opening strategic summary.
 * Renders introductory text (1-3 sentences, ≤300 chars) above the Guest Journey layer,
 * summarizing the three-layer strategic flow.
 *
 * Requirements: 11.1
 */

interface IntroTextProps {
  text: string;
}

export function IntroText({ text }: IntroTextProps) {
  return (
    <div className="w-full bg-brand-cream-50 py-8 px-4">
      <p className="mx-auto max-w-3xl text-center font-serif text-lg leading-relaxed text-brand-brown-800">
        {text}
      </p>
    </div>
  );
}
