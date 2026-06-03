"use client";

import { cn } from "@/lib/utils";
import { StrategicItem } from "@/lib/data";
import { useInteraction } from "@/lib/interaction-context";

interface StrategicItemsListProps {
  items: StrategicItem[];
  accentColor?: string;
}

export function StrategicItemsList({
  items,
  accentColor = "bg-brand-sage-400",
}: StrategicItemsListProps) {
  const { activeId, highlightedIds, activate, deactivate } = useInteraction();
  const hasActive = highlightedIds.size > 0;

  return (
    <ul className="space-y-3" role="list">
      {items.map((item) => {
        const isItemActive = activeId === item.id;
        const isHighlighted = highlightedIds.has(item.id);
        const isDimmed = hasActive && !isHighlighted;

        return (
          <li
            key={item.id}
            onMouseEnter={() => activate(item.id)}
            onMouseLeave={() => deactivate()}
            onFocus={() => activate(item.id)}
            onBlur={() => deactivate()}
            tabIndex={0}
            role="button"
            aria-label={item.label}
            className={cn(
              "flex items-start gap-3 rounded px-1 py-0.5 cursor-default transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-orange-400",
              (isItemActive || isHighlighted) && "bg-brand-cream-100",
              isDimmed && "opacity-25",
            )}
          >
            <span
              className={cn(
                "mt-2 h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-200",
                isHighlighted ? "bg-brand-orange-400" : accentColor
              )}
              aria-hidden="true"
            />
            <div>
              <span className="font-semibold text-brand-brown-900">
                {item.label}
              </span>
              {item.description && (
                <p className="mt-0.5 text-sm text-brand-brown-800">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
