/**
 * NarrativeParagraph - Server Component for expanded narrative content.
 * Renders a 2-5 sentence narrative paragraph with proper typography
 * when a pillar section is in expanded state.
 *
 * Requirements: 3.3, 4.4, 5.4, 6.4
 */

import { cn } from "@/lib/utils";

interface NarrativeParagraphProps {
  text: string;
  className?: string;
}

export function NarrativeParagraph({ text, className }: NarrativeParagraphProps) {
  return (
    <p
      className={cn(
        "font-sans text-base leading-relaxed text-brand-brown-800 mb-4",
        className
      )}
    >
      {text}
    </p>
  );
}
