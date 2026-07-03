import type { Race } from "@/types";

import { TrackPreview } from "@/components/races/track-preview";
import { Badge } from "@/components/ui/badge";
import { RacingShell } from "@/components/ui/racing-shell";

interface RaceSpotlightProps {
  race: Race;
  statusText: string;
}

export function RaceSpotlight({ race, statusText }: RaceSpotlightProps) {
  const weekendStart = new Date(new Date(race.raceAt).getTime() - 2 * 24 * 60 * 60 * 1000);
  const weekendLabel = `${weekendStart.toLocaleDateString("fr-FR", { day: "2-digit", month: "long" })} — ${new Date(
    race.raceAt
  ).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}`;

  return (
    <RacingShell className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.26em] text-racing-glow">GP actif</p>
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{race.name}</h2>
        <p className="text-sm text-zinc-300">{race.circuit}</p>
        <div className="flex flex-wrap gap-2">
          <Badge>{statusText}</Badge>
          <Badge tone="neutral">{weekendLabel}</Badge>
          <Badge tone="neutral">Round {race.round}</Badge>
        </div>
      </div>
      <TrackPreview race={race} />
    </RacingShell>
  );
}
