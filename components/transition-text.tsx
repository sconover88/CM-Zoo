/**
 * TransitionText - Server Component for connective text between layers.
 * Renders transition text explaining how one layer connects to the next,
 * referencing both layer names. Visually distinguished from layer content
 * with italic serif styling, subtle background, and decorative dividers.
 *
 * Requirements: 11.2
 */

interface TransitionTextProps {
  text: string;
  fromLayer: string;
  toLayer: string;
}

export function TransitionText({ text, fromLayer, toLayer }: TransitionTextProps) {
  return (
    <div
      className="w-full bg-brand-cream-100 py-12 px-4"
      role="separator"
      aria-label={`Transition from ${fromLayer} to ${toLayer}`}
    >
      {/* Top decorative divider */}
      <div className="mx-auto mb-6 flex max-w-3xl items-center gap-4">
        <span className="h-px flex-1 bg-brand-sage-200" />
        <span className="text-brand-sage-600 text-sm font-sans tracking-widest uppercase">
          {fromLayer} → {toLayer}
        </span>
        <span className="h-px flex-1 bg-brand-sage-200" />
      </div>

      {/* Transition narrative */}
      <p className="mx-auto max-w-2xl text-center font-serif italic text-lg leading-relaxed text-brand-brown-700">
        {text}
      </p>

      {/* Bottom decorative divider */}
      <div className="mx-auto mt-6 h-px max-w-3xl bg-brand-sage-200" />
    </div>
  );
}
