import { cn } from "@/lib/utils";

interface DecorativeElementProps {
  variant: "brush-stroke" | "organic-blob" | "leaf-pattern";
  position: "top-right" | "bottom-left" | "center-right";
  className?: string;
}

const positionClasses: Record<DecorativeElementProps["position"], string> = {
  "top-right": "top-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "center-right": "top-1/2 right-0 -translate-y-1/2",
};

function BrushStroke() {
  return (
    <svg
      width="200"
      height="60"
      viewBox="0 0 200 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 35C20 20 50 45 80 30C110 15 130 40 160 25C175 18 190 28 195 32"
        stroke="#adb89e"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.15"
      />
      <path
        d="M10 42C35 28 65 50 95 38C125 26 145 45 175 35C185 31 195 36 198 38"
        stroke="#d1d7c7"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.12"
      />
    </svg>
  );
}

function OrganicBlob() {
  return (
    <svg
      width="160"
      height="140"
      viewBox="0 0 160 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M80 10C110 10 140 30 145 60C150 90 130 120 100 125C70 130 30 115 20 85C10 55 50 10 80 10Z"
        fill="#adb89e"
        opacity="0.1"
      />
      <path
        d="M90 25C115 28 130 50 128 75C126 100 105 115 80 112C55 109 40 90 45 65C50 40 65 22 90 25Z"
        fill="#f5e9d4"
        opacity="0.15"
      />
    </svg>
  );
}

function LeafPattern() {
  return (
    <svg
      width="120"
      height="180"
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M60 10C60 10 80 30 75 55C70 80 60 90 60 90C60 90 50 80 45 55C40 30 60 10 60 10Z"
        fill="#adb89e"
        opacity="0.12"
      />
      <path
        d="M60 60C60 60 85 75 82 100C79 125 60 140 60 140C60 140 41 125 38 100C35 75 60 60 60 60Z"
        fill="#8a9a74"
        opacity="0.1"
      />
      <path
        d="M60 110C60 110 78 125 76 145C74 165 60 175 60 175C60 175 46 165 44 145C42 125 60 110 60 110Z"
        fill="#d1d7c7"
        opacity="0.15"
      />
    </svg>
  );
}

const variantComponents: Record<DecorativeElementProps["variant"], () => React.JSX.Element> = {
  "brush-stroke": BrushStroke,
  "organic-blob": OrganicBlob,
  "leaf-pattern": LeafPattern,
};

export function DecorativeElement({
  variant,
  position,
  className,
}: DecorativeElementProps) {
  const VariantSvg = variantComponents[variant];

  return (
    <div
      className={cn(
        "absolute z-0 pointer-events-none",
        positionClasses[position],
        className
      )}
    >
      <VariantSvg />
    </div>
  );
}
