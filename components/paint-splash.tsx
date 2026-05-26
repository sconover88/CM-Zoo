import { cn } from "@/lib/utils";

interface PaintSplashProps {
  variant?: "cream" | "grey";
  position?: "left" | "right";
  className?: string;
}

/**
 * PaintSplash - Renders a watercolor/paint splash SVG behind images.
 * Creates an organic, loose watercolor effect using muted cream or grey tones.
 * Positioned slightly offset from the image to peek out behind/beside it.
 */
export function PaintSplash({
  variant = "cream",
  position = "right",
  className,
}: PaintSplashProps) {
  const positionClasses =
    position === "right"
      ? "-right-6 -top-4 md:-right-8 md:-top-6"
      : "-left-6 -bottom-4 md:-left-8 md:-bottom-6";

  return (
    <div
      className={cn(
        "absolute pointer-events-none z-0 w-48 h-48 md:w-64 md:h-64",
        positionClasses,
        className
      )}
      aria-hidden="true"
    >
      {variant === "cream" ? <CreamSplash /> : <GreySplash />}
    </div>
  );
}

function CreamSplash() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <path
        d="M100,20 C140,15 175,40 180,80 C185,120 165,155 130,170 C95,185 55,175 35,145 C15,115 20,70 50,45 C70,28 80,22 100,20 Z"
        fill="#f5e9d4"
        opacity="0.6"
      />
      <path
        d="M110,35 C145,32 168,55 172,88 C176,121 158,148 128,160 C98,172 65,162 48,138 C31,114 38,78 62,58 C78,44 90,37 110,35 Z"
        fill="#faf3e6"
        opacity="0.5"
      />
      <path
        d="M90,50 C120,45 148,62 155,90 C162,118 148,142 125,152 C102,162 72,155 58,135 C44,115 50,82 68,65 C80,55 85,51 90,50 Z"
        fill="#fdf9f3"
        opacity="0.4"
      />
    </svg>
  );
}

function GreySplash() {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <path
        d="M95,25 C135,18 170,45 178,85 C186,125 162,160 125,172 C88,184 50,168 32,135 C14,102 25,58 58,38 C72,29 82,26 95,25 Z"
        fill="#e8ebe3"
        opacity="0.5"
      />
      <path
        d="M105,40 C138,36 162,58 168,88 C174,118 155,145 128,155 C101,165 70,155 55,132 C40,109 48,75 70,58 C84,47 94,41 105,40 Z"
        fill="#d1d7c7"
        opacity="0.4"
      />
      <path
        d="M100,55 C125,50 148,68 152,92 C156,116 142,138 122,146 C102,154 78,148 65,130 C52,112 58,85 75,70 C85,62 92,56 100,55 Z"
        fill="#f6f7f4"
        opacity="0.35"
      />
    </svg>
  );
}
