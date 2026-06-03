import { HeroSection } from "@/components/hero-section";
import { FrameworkDiagram } from "@/components/framework-diagram";

export default function Home() {
  return (
    <main className="min-h-screen pt-14">
      <HeroSection />
      <FrameworkDiagram />
    </main>
  );
}
