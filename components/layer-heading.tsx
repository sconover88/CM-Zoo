interface LayerHeadingProps {
  name: string;
  index: number;
}

export function LayerHeading({ name, index }: LayerHeadingProps) {
  return (
    <div
      className="animate-layer-entrance opacity-0"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-brand-brown-900">
        {name}
      </h2>
      <div
        className="mt-2 h-1 w-16 rounded-full bg-brand-sage-400"
        aria-hidden="true"
      />
    </div>
  );
}
