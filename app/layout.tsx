import type { Metadata } from "next";
import { playfairDisplay, inter } from "@/lib/fonts";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SiteNav } from "@/components/site-nav";
import { InteractionProvider } from "@/lib/interaction-context";

export const metadata: Metadata = {
  title: "Cheyenne Mountain Zoo | Strategic Story",
  description:
    "An interactive strategic one-pager presenting Cheyenne Mountain Zoo's three-layer narrative: Guest Journey, Enablers, and Strategic Outcomes across People, Planet, and Profit pillars.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        "scroll-smooth",
        playfairDisplay.variable,
        inter.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col bg-brand-cream-50 text-brand-brown-900">
        <SiteNav />
        <InteractionProvider>
          {children}
        </InteractionProvider>
      </body>
    </html>
  );
}
