const PHASES = [
  "Discover & Plan",
  "Arrival",
  "Explore Exhibits",
  "Signature Experience",
  "Departure",
];

const ROWS: {
  label: string;
  accent: string;
  labelBg: string;
  cells: string[];
}[] = [
  {
    label: "Touchpoints",
    accent: "bg-brand-sage-600",
    labelBg: "bg-brand-sage-600 text-white",
    cells: [
      "Website, social media, email newsletter",
      "Parking signage, gate entry, welcome kiosk",
      "Exhibit panels, staff, mobile app",
      "Giraffe Feeding deck, keeper talks, event stage",
      "Gift shop, exit survey, social channels",
    ],
  },
  {
    label: "Guest Actions",
    accent: "bg-sky-500",
    labelBg: "bg-[#9AAEC6] text-[#012b1c]",
    cells: [
      "Research visit, compare memberships, purchase tickets",
      "Park, enter, orient with map or app",
      "Walk, photograph animals, read signage",
      "Reserve, feed giraffe, connect with keeper",
      "Shop souvenirs, complete survey, share photos",
    ],
  },
  {
    label: "Emotions",
    accent: "bg-amber-400",
    labelBg: "bg-[#E9ED62] text-[#012b1c]",
    cells: [
      "😊 Excited & curious",
      "😐 Slightly overwhelmed",
      "😄 Engaged & joyful",
      "🤩 Thrilled & connected",
      "😌 Nostalgic & satisfied",
    ],
  },
  {
    label: "Opportunities",
    accent: "bg-brand-orange-500",
    labelBg: "bg-brand-orange-500 text-white",
    cells: [
      "Improve digital booking UX & membership portal",
      "Streamline arrival with mobile check-in & wayfinding",
      "Enhance in-exhibit content via app overlays",
      "Expand premium & conservation-linked experiences",
      "Drive post-visit donations & return engagement",
    ],
  },
];

/**
 * JourneyMapSection — horizontal journey map for the zoo guest experience.
 * Five phases across the top; four rows: Touchpoints, Actions, Emotions, Opportunities.
 */
export function JourneyMapSection() {
  return (
    <section className="w-full">
      {/* Section heading */}
      <div className="mb-6">
        <p className="font-sans text-xs font-bold uppercase tracking-widest text-brand-sage-600 mb-1">
          Guest Experience
        </p>
        <h2 className="font-serif text-2xl font-bold text-brand-brown-900">
          Journey Map
        </h2>
        <p className="mt-2 text-sm text-brand-brown-700 max-w-xl">
          Five stages of the CMZoo visit — from first discovery through departure — mapped against key touchpoints, actions, emotions, and strategic opportunities.
        </p>
      </div>

      {/* Map table — horizontally scrollable on small screens */}
      <div className="overflow-x-auto rounded-2xl border border-brand-sage-100 shadow-sm">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          {/* Phase headers */}
          <thead>
            <tr className="bg-[#016744]">
              {/* Empty top-left corner */}
              <th className="w-[120px] p-3" aria-hidden="true" />
              {PHASES.map((phase) => (
                <th
                  key={phase}
                  className="px-4 py-3 text-center font-semibold text-white tracking-wide text-xs uppercase"
                >
                  {phase}
                </th>
              ))}
            </tr>
          </thead>

          {/* Data rows */}
          <tbody>
            {ROWS.map((row, ri) => (
              <tr key={row.label} className={ri % 2 === 0 ? "bg-white" : "bg-brand-cream-50"}>
                {/* Row label */}
                <td className={`${row.labelBg} px-3 py-4 text-xs font-bold uppercase tracking-wider text-center align-middle`}>
                  {row.label}
                </td>

                {/* Cells */}
                {row.cells.map((cell, ci) => (
                  <td
                    key={ci}
                    className="px-4 py-4 text-brand-brown-700 leading-snug align-top border-l border-brand-sage-100"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Phase connector dots */}
      <div className="flex justify-between items-center px-[120px] mt-3" aria-hidden="true">
        {PHASES.map((phase, i) => (
          <div key={phase} className="flex-1 flex items-center">
            <div className="w-2.5 h-2.5 rounded-full bg-brand-sage-400 shrink-0" />
            {i < PHASES.length - 1 && (
              <div className="flex-1 h-px bg-brand-sage-200 mx-1" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
