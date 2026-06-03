import Image from "next/image";

export function HeroSection() {
  return (
    <header className="relative w-full h-[500px] overflow-hidden">
      <Image
        src="/Header-giraffe-feeding2-1440x810.jpg"
        alt="Guest feeding a giraffe at Cheyenne Mountain Zoo"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#016744]/75 via-[#016744]/15 to-transparent" />
    </header>
  );
}
