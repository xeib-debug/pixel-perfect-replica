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
          <div className="intro-horizon" />
          <div className="intro-ambient" />
          <svg className="intro-mist" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
            <defs>
              <filter id="atmospheric-mist" x="-20%" y="-50%" width="140%" height="200%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency=".006 .013"
                  numOctaves="3"
                  seed="18"
                />
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope=".32" />
                </feComponentTransfer>
                <feComposite in2="SourceGraphic" operator="in" />
                <feGaussianBlur stdDeviation="28" />
              </filter>
              <linearGradient id="mist-color" x1="0" y1="0" x2="1" y2="0">
                <stop className="sunset-mid" />
                <stop offset=".5" className="sunset-pink" />
                <stop offset="1" className="sunset-top" />
              </linearGradient>
            </defs>
            <g filter="url(#atmospheric-mist)" fill="url(#mist-color)">
              <path d="M-200 440Q300 210 850 420T1800 320V720Q1250 610 720 700T-200 650Z" />
              <path d="M-200 720Q500 510 1100 620T1800 500V950H-200Z" />
            </g>
          </svg>
          <div className="intro-particles">
            {Array.from({ length: 32 }, (_, index) => (
              <span className="intro-dust" key={index} />
            ))}
          </div>
          <div className="intro-vignette" />
        </div>
        <IntroLogo />
        <div className="intro-bloom" aria-hidden="true" />
      </div>
      <div className="intro-replay">
        <Button variant="intro" onClick={() => setReplay((value) => value + 1)}>
          <RotateCcw aria-hidden="true" /> Repetir Intro
        </Button>
      </div>
    </main>
  );
}
