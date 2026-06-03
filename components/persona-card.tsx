import Image from "next/image";

/** Dot-rating row used for personality traits */
function TraitBar({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs font-semibold text-white tracking-wide">{label}</span>
      <div className="flex gap-1.5 shrink-0">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-full border border-white/40 ${
              i <= score ? "bg-white" : "bg-white/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/** Bullet-list section (Needs / Wants / Motivations) */
function InfoSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <div>
      <h3 className="font-serif text-base font-bold text-brand-brown-900 pb-1.5 mb-2 border-b border-brand-sage-200">
        {title}
      </h3>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="text-sm text-brand-brown-700 leading-snug">
            <span className="mr-1.5 text-brand-sage-500">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const PERSONA = {
  name: "Sarah T.",
  age: 38,
  location: "Colorado Springs, CO",
  role: "Annual Passholder · Zoo Parent",
  photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  quote:
    "I love bringing my kids here, but I wish I could donate to conservation more easily during our visit.",
  traits: [
    { label: "Tech Savvy", score: 4 },
    { label: "Conservation-Minded", score: 5 },
    { label: "Family-Focused", score: 5 },
  ],
  needs: [
    "Digital ticketing & membership management",
    "Clear wayfinding through exhibits",
    "Accessible donation options at point-of-experience",
    "Real-time feeding & event schedules",
  ],
  wants: [
    "Personalised zoo app with live animal updates",
    "Conservation impact tied to her contributions",
    "Exclusive annual-member experiences",
    "Easy advance reservations for giraffe feeding",
  ],
  motivations: [
    "Creating lasting family memories",
    "Actively supporting wildlife conservation",
    "Connecting her children with nature",
    "Feeling like a valued community partner",
  ],
};

/**
 * PersonaCard — Zoo visitor persona structured card.
 * Left column: photo, pull quote, personality traits.
 * Right column: Needs, Wants, Motivations.
 */
export function PersonaCard() {
  const { name, age, location, role, photo, quote, traits, needs, wants, motivations } =
    PERSONA;

  return (
    <div className="w-full rounded-2xl overflow-hidden shadow-md border border-brand-sage-100">
      {/* ── Header bar ── */}
      <div className="bg-brand-cream-50 border-b border-brand-sage-100 px-8 py-4 flex flex-wrap items-center gap-x-6 gap-y-1">
        <span className="font-serif text-2xl font-bold text-brand-brown-900">{name}</span>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-brand-brown-700">
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-brand-sage-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 1 0-16 0"/></svg>
            {age} years old
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-brand-sage-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
            {location}
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-brand-sage-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
            {role}
          </span>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="flex flex-col md:flex-row">
        {/* Left column — photo + quote + traits */}
        <div className="md:w-[34%] bg-[#016744] flex flex-col gap-5 p-6">
          {/* Pull quote */}
          <div className="bg-white/10 border border-white/20 rounded-xl p-4">
            <span className="text-brand-orange-400 font-serif text-2xl leading-none select-none" aria-hidden="true">&ldquo;&ldquo;</span>
            <p className="text-sm text-white/90 italic leading-relaxed mt-1">{quote}</p>
            <span className="text-brand-orange-400 font-serif text-2xl leading-none select-none float-right" aria-hidden="true">&rdquo;&rdquo;</span>
          </div>

          {/* Photo */}
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
            <Image src={photo} alt={`Persona: ${name}`} fill sizes="400px" className="object-cover object-top" />
          </div>

          {/* Personality traits */}
          <div className="space-y-2.5 mt-auto pt-2">
            {traits.map((t) => (
              <TraitBar key={t.label} label={t.label} score={t.score} />
            ))}
          </div>
        </div>

        {/* Right column — Needs / Wants / Motivations */}
        <div className="flex-1 bg-white p-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <InfoSection title="Needs" items={needs} />
          <InfoSection title="Wants" items={wants} />
          <InfoSection title="Motivations" items={motivations} />
        </div>
      </div>
    </div>
  );
}
