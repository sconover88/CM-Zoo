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
      className="w-full bg-[#016744] py-10 px-4"
      role="separator"
      aria-label={`Transition from ${fromLayer} to ${toLayer}`}
    >
      <div className="mx-auto max-w-5xl">
        {/* Layer labels with directional arrow */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-white/60">
            {fromLayer}
          </span>
          <span
            className="font-sans text-brand-orange-400 font-bold text-lg leading-none"
            aria-hidden="true"
          >
            ↓
          </span>
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-white">
            {toLayer}
          </span>
        </div>

        {/* Accent rule */}
        <div className="mx-auto mb-5 h-px w-24 bg-brand-orange-400/40" aria-hidden="true" />

        {/* Narrative */}
        <p className="mx-auto max-w-2xl text-center font-serif italic text-lg leading-relaxed text-white">
          {text}
        </p>
      </div>
    </div>
  );
}
