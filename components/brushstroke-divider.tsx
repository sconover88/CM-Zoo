import { cn } from "@/lib/utils";

interface BrushstrokeDividerProps {
  variant?: 1 | 2 | 3 | 4 | 5;
  flip?: boolean;
  className?: string;
}

/**
 * BrushstrokeDivider - Uses the actual brushstroke SVG assets recolored
 * to match the site's cream background color via CSS filter.
 * The SVGs are black shapes that get inverted + adjusted to cream.
 */
export function BrushstrokeDivider({
  variant = 1,
  flip = false,
  className,
}: BrushstrokeDividerProps) {
  const fileMap: Record<number, string> = {
    1: "/brushstrokes/4.svg",
    2: "/brushstrokes/5.svg",
    3: "/brushstrokes/6.svg",
    4: "/brushstrokes/7.svg",
    5: "/brushstrokes/8.svg",
  };

  const src = fileMap[variant] || fileMap[1];

  return (
    <div
      className={cn(
        "w-full overflow-hidden leading-[0] relative",
        className
      )}
      aria-hidden="true"
      style={{ marginTop: "-2px", marginBottom: "-2px" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className={cn(
          "w-full h-auto opacity-70",
          flip && "scale-x-[-1]"
        )}
        style={{
          filter: "invert(96%) sepia(5%) saturate(300%) hue-rotate(20deg) brightness(103%)",
          transform: flip ? "scaleX(-1) scaleY(1.8)" : "scaleY(1.8)",
          transformOrigin: "center top",
        }}
      />
    </div>
  );
}
