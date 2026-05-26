import { cn } from "@/lib/utils"

interface AnimalIconProps {
  animal: "giraffe" | "penguin" | "otter" | "elephant"
  className?: string
  size?: number
}

function GiraffePath() {
  return (
    <path
      d="M18 2l1 1 1 2v3l-1 2-1 1v2l1 1v2l-1 3v4l-1 3h-2v-3l-1-2v-4l1-3v-2l-1-1-1-2V8l1-2V4l1-1 1-1h2zM14 6l-1 1v2l1 1v1l-1 2v3l-1 3v3h-2l1-3v-3l1-3V9l1-2V5l1-1z"
      fill="currentColor"
    />
  )
}

function PenguinPath() {
  return (
    <path
      d="M12 2c1.5 0 3 .8 3.5 2.5.5 1.5.5 3 0 4.5l1 1.5.5 2v3l-.5 2-1 2-1 2.5H10l-1-2.5-1-2-.5-2v-3l.5-2 1-1.5c-.5-1.5-.5-3 0-4.5C9 2.8 10.5 2 12 2zm-1.5 14c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5h-3zm-1-9a1 1 0 100 2 1 1 0 000-2zm5 0a1 1 0 100 2 1 1 0 000-2z"
      fill="currentColor"
    />
  )
}

function OtterPath() {
  return (
    <path
      d="M6 5c1-1 2.5-1.5 4-1.5h4c1.5 0 3 .5 4 1.5 1.5 1.5 2 3.5 1.5 5.5l-1 3-2 3-2 2.5-1.5 1.5h-2L9.5 19l-2-2.5-2-3-1-3C4 8.5 4.5 6.5 6 5zm3 3a1.2 1.2 0 100 2.4A1.2 1.2 0 009 8zm6 0a1.2 1.2 0 100 2.4A1.2 1.2 0 0015 8zm-3 2.5c-.8 0-1.5.4-2 1 .5.4 1.2.7 2 .7s1.5-.3 2-.7c-.5-.6-1.2-1-2-1z"
      fill="currentColor"
    />
  )
}

function ElephantPath() {
  return (
    <path
      d="M17 4c2 0 3.5 1.5 4 3.5.3 1.5 0 3-1 4l-1 2v3l.5 2v1.5l-1 1H16l-.5-1.5V18l-1-1h-5l-1 1v1.5L8 21H5.5l-1-1V18.5l.5-2v-3l-1-2c-1-1-1.3-2.5-1-4C3.5 5.5 5 4 7 4c1 0 2 .5 2.5 1.5h5C15 4.5 16 4 17 4zM7.5 7a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm9 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zM12 10c-1 0-2 .5-2 1.5v2c0 .5.3 1 .8 1.2l1.2.3 1.2-.3c.5-.2.8-.7.8-1.2v-2c0-1-1-1.5-2-1.5z"
      fill="currentColor"
    />
  )
}

const animalPaths: Record<AnimalIconProps["animal"], () => React.JSX.Element> = {
  giraffe: GiraffePath,
  penguin: PenguinPath,
  otter: OtterPath,
  elephant: ElephantPath,
}

export function AnimalIcon({ animal, className, size = 24 }: AnimalIconProps) {
  const PathComponent = animalPaths[animal]

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn("inline-block shrink-0", className)}
      aria-hidden="true"
      role="img"
    >
      <PathComponent />
    </svg>
  )
}
