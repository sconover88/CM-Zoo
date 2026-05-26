import { pageContent } from "@/lib/data";
import { HeroSection } from "@/components/hero-section";
import { IntroText } from "@/components/intro-text";
import { LayerSection } from "@/components/layer-section";
import { TransitionText } from "@/components/transition-text";
import { ConcludingStatement } from "@/components/concluding-statement";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection
        title={pageContent.title}
        centennialText={pageContent.centennialText}
      />

      <div className="space-y-8">
        <IntroText text={pageContent.introText} />

        <LayerSection layer={pageContent.layers[0]} index={0} />

        <TransitionText
          text={pageContent.transitions[0].text}
          fromLayer={pageContent.transitions[0].fromLayerName}
          toLayer={pageContent.transitions[0].toLayerName}
        />

        <LayerSection layer={pageContent.layers[1]} index={1} />

        <TransitionText
          text={pageContent.transitions[1].text}
          fromLayer={pageContent.transitions[1].fromLayerName}
          toLayer={pageContent.transitions[1].toLayerName}
        />

        <LayerSection layer={pageContent.layers[2]} index={2} />

        <ConcludingStatement text={pageContent.concludingStatement} />
      </div>
    </main>
  );
}
