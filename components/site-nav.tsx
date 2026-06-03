import Link from "next/link";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Guest Journey", href: "/people" },
  { label: "Enablers", href: "/#enablers" },
  { label: "Strategic Outcomes", href: "/#outcomes" },
];

/**
 * Sticky top navigation — always opaque white bar.
 * Text: #333333, 12 px, all-caps. Underline on hover.
 * Guest Journey links to the /people page.
 */
export function SiteNav() {
  return (
    <nav
      className="fixed top-0 inset-x-0 z-40 bg-white border-b border-gray-200 shadow-sm"
      aria-label="Site navigation"
    >
      <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-14">
        {/* Brand mark */}
        <Link
          href="/"
          className="font-sans text-xs font-bold tracking-widest uppercase text-[#333333] hidden sm:block hover:underline transition-all"
        >
          CM Zoo · Strategic Story
        </Link>

        {/* Nav links */}
        <div className="flex items-center gap-1 ml-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-3 py-2",
                "font-sans uppercase tracking-wider",
                "text-[#333333] hover:underline",
                "transition-all duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#016744] focus-visible:ring-offset-1"
              )}
              style={{ fontSize: "14px" }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
