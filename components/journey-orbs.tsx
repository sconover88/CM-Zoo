"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { JourneyNode } from "@/lib/data";
import { useInteraction } from "@/lib/interaction-context";
import { JourneyModal } from "@/components/journey-modal";

/**
 * Absolute-positioned organic layout for each orb on desktop.
 * Percentages are relative to the 480px-tall container.
 * On mobile, orbs collapse to a responsive 2-column grid.
 */
const orbConfigs: {
  left: string;
  top: string;
  size: "md" | "lg";
}[] = [
  { left: "4%",  top: "8%",  size: "md" }, // Ticketing
  { left: "24%", top: "2%",  size: "md" }, // Exhibits
  { left: "51%", top: "12%", size: "lg" }, // Giraffe Feeding (signature — largest)
  { left: "75%", top: "3%",  size: "md" }, // Conservation Storytelling
  { left: "10%", top: "57%", size: "md" }, // Donor & Member Touchpoints
  { left: "40%", top: "60%", size: "md" }, // Events
  { left: "66%", top: "54%", size: "md" }, // Food & Retail
  { left: "33%", top: "30%", size: "md" }, // Educational Moments
];

const sizeClasses: Record<"md" | "lg", string> = {
  md: "w-[104px] h-[104px]",
  lg: "w-[124px] h-[124px]",
};

interface JourneyOrbsProps {
  nodes: JourneyNode[];
}

export function JourneyOrbs({ nodes }: JourneyOrbsProps) {
  const { activeId, highlightedIds, activate, deactivate } = useInteraction();
  const [openModalNodeId, setOpenModalNodeId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const openModalNode = nodes.find((n) => n.id === openModalNodeId) ?? null;
  const hasActive = highlightedIds.size > 0;

  const handleEnter = (id: string) => {
    setHoveredId(id);
    if (!openModalNodeId) activate(id);
  };

  const handleLeave = () => {
    setHoveredId(null);
    if (!openModalNodeId) deactivate();
  };

  const handleClick = (id: string) => {
    setOpenModalNodeId(id);
    activate(id);
  };

  const handleModalClose = () => {
    setOpenModalNodeId(null);
    setHoveredId(null);
    deactivate();
  };

  return (
    <>
      {/* ── Desktop: absolute organic scatter ── */}
      <div
        className="relative w-full hidden md:block overflow-visible"
        style={{ height: "480px" }}
        aria-label="Guest journey touchpoints — click any element to learn more"
      >
        {nodes.map((node, i) => {
          const config = orbConfigs[i];
          if (!config) return null;

          const isActive = activeId === node.id;
          const isHighlighted = highlightedIds.has(node.id);
          const isDimmed = hasActive && !isHighlighted;
          const isHovered = hoveredId === node.id;

          return (
            <div
              key={node.id}
              className="absolute"
              style={{ left: config.left, top: config.top }}
            >
              {/* Tooltip — shown below the orb on hover */}
              {isHovered && (
                <div
                  className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-3 z-30"
                  role="tooltip"
                  id={`tooltip-${node.id}`}
                >
                  {/* Upward-pointing arrow */}
                  <div
                    className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0"
                    style={{
                      borderLeft: "6px solid transparent",
                      borderRight: "6px solid transparent",
                      borderBottom: "7px solid #016744",
                    }}
                    aria-hidden="true"
                  />
                  <div className="bg-[#016744] text-brand-cream-50 text-xs rounded-lg px-3 py-2 max-w-[168px] text-center leading-snug shadow-xl">
                    {node.shortDescription}
                  </div>
                </div>
              )}

              <button
                onClick={() => handleClick(node.id)}
                onMouseEnter={() => handleEnter(node.id)}
                onMouseLeave={handleLeave}
                onFocus={() => handleEnter(node.id)}
                onBlur={handleLeave}
                aria-label={`${node.label} — ${node.shortDescription}. Click for details.`}
                aria-describedby={isHovered ? `tooltip-${node.id}` : undefined}
                className={cn(
                  sizeClasses[config.size],
                  "rounded-full flex flex-col items-center justify-center text-center",
                  "cursor-pointer select-none",
                  "transition-all duration-200 ease-out",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-cream-50",
                  // Base
                  "bg-[#016744] text-brand-cream-50",
                  "shadow-[0_4px_20px_rgba(1,103,68,0.18)]",
                  // Active (this orb is the one activated)
                  isActive &&
                    "scale-110 shadow-[0_8px_32px_rgba(1,103,68,0.38)] ring-2 ring-brand-orange-400/70 bg-[#017d52]",
                  // Highlighted (related to active, but not the active itself)
                  !isActive && isHighlighted && "ring-1 ring-brand-orange-400/40",
                  // Hovered (not yet active via context — shows scale intent)
                  isHovered && !isActive && "scale-105 shadow-[0_6px_24px_rgba(1,103,68,0.28)]",
                  // Dimmed
                  isDimmed && "opacity-25 scale-95",
                )}
              >
                <span className="font-sans text-[10px] font-bold uppercase tracking-wide leading-tight px-3">
                  {node.label}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* ── Mobile: 2-column grid ── */}
      <div className="grid grid-cols-2 gap-3 md:hidden" role="list">
        {nodes.map((node) => {
          const isHighlighted = highlightedIds.has(node.id);
          const isDimmed = hasActive && !isHighlighted;

          return (
            <button
              key={node.id}
              role="listitem"
              onClick={() => handleClick(node.id)}
              onFocus={() => handleEnter(node.id)}
              onBlur={handleLeave}
              aria-label={`${node.label}: ${node.shortDescription}`}
              className={cn(
                "rounded-2xl p-4 text-left",
                "bg-[#016744] text-brand-cream-50",
                "shadow-sm transition-all duration-200",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange-400",
                isDimmed && "opacity-30",
              )}
            >
              <span className="font-sans text-sm font-bold uppercase tracking-wide block leading-tight">
                {node.label}
              </span>
              <span className="font-sans text-xs text-brand-cream-200/70 mt-1.5 block leading-relaxed">
                {node.shortDescription}
              </span>
            </button>
          );
        })}
      </div>

      {/* Modal */}
      {openModalNode && (
        <JourneyModal node={openModalNode} onClose={handleModalClose} />
      )}
    </>
  );
}
