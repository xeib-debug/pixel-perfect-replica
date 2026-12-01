import { useEffect, useState } from "react";

export type IntroPhase = "arrival" | "dissolve" | "zoom" | "complete";
export const INTRO_TIMING = { dissolve: 1500, zoom: 3000, complete: 5500 } as const;

export function useIntroSequence(replay: number) {
  const [phase, setPhase] = useState<IntroPhase>("arrival");
  useEffect(() => {
    setPhase("arrival");
    const timers = [
      setTimeout(() => setPhase("dissolve"), INTRO_TIMING.dissolve),
      setTimeout(() => setPhase("zoom"), INTRO_TIMING.zoom),
      setTimeout(() => setPhase("complete"), INTRO_TIMING.complete),
    ];
    return () => timers.forEach(clearTimeout);
  }, [replay]);
  return phase;
}
