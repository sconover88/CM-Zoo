import { cn } from "@/lib/utils";
import { StrategicItem } from "@/lib/data";

interface StrategicItemsListProps {
  items: StrategicItem[];
  accentColor?: string; // Tailwind color class for bullet/accent
}

export function StrategicItemsList({
  items,
  accentColor = "bg-brand-sage-400",
}: StrategicItemsListProps) {
  return (
    <ul className="space-y-3" role="list">
      {items.map((item) => (
        <li key={item.id} className="flex items-start gap-3">
          <span
            className={cn(
              "mt-2 h-2.5 w-2.5 shrink-0 rounded-full",
              accentColor
            )}
            aria-hidden="true"
          />
          <div>
            <span className="font-semibold text-brand-brown-900">
              {item.label}
            </span>
            {item.description && (
              <p className="mt-0.5 text-sm text-brand-brown-700/80">
                {item.description}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
