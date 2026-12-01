import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IntroLogo } from "@/components/intro-logo";
import { useIntroSequence } from "@/hooks/use-intro-sequence";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GTA VI — Intro Vice City" },
      {
        name: "description",
        content:
          "Intro animada de GTA VI: palmeras, atardecer neón y un zoom hacia la transparencia.",
      },
      { property: "og:title", content: "GTA VI — Intro Vice City" },
      {
        property: "og:description",
        content: "Una secuencia cinematográfica de 5,5 segundos inspirada en Vice City.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [replay, setReplay] = useState(0);
  const phase = useIntroSequence(replay);
  return (
    <main className="intro-screen" data-phase={phase} aria-label="Intro GTA VI">
      <div key={replay}>
        <div className="intro-backdrop" />
        <div className="intro-atmosphere" aria-hidden="true">
          {Array.from({ length: 6 }, (_, index) => (
            <span className="intro-dust" key={index} />
          ))}
        </div>
        <IntroLogo />
      </div>
      <div className="intro-replay">
        <Button variant="intro" onClick={() => setReplay((value) => value + 1)}>
          <RotateCcw aria-hidden="true" /> Repetir Intro
        </Button>
      </div>
    </main>
  );
}
