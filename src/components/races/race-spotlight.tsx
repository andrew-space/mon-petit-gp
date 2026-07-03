import type { Race } from "@/types";

import { TrackPreview } from "@/components/races/track-preview";
import { Badge } from "@/components/ui/badge";
import { RacingShell } from "@/components/ui/racing-shell";
import { getCountryFlag } from "@/lib/domain/flags";

interface RaceSpotlightProps {
  race: Race;
  statusText: string;
  compact?: boolean;
}

export function RaceSpotlight({ race, statusText, compact = false }: RaceSpotlightProps) {
  const weekendStart = new Date(new Date(race.raceAt).getTime() - 2 * 24 * 60 * 60 * 1000);
  const weekendLabel = `${weekendStart.toLocaleDateString("fr-FR", { day: "2-digit", month: "long" })} — ${new Date(
    race.raceAt
  ).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}`;
  const flag = getCountryFlag(race.countryCode);

  return (
    <RacingShell className={`grid gap-4 ${compact ? "lg:grid-cols-[1.3fr_0.7fr]" : "lg:grid-cols-[1.2fr_0.8fr]"}`}>
      <div className={compact ? "space-y-2.5" : "space-y-3"}>
        <p className="text-xs uppercase tracking-[0.26em] text-racing-glow">
          GP actif · {flag} {race.short}
        </p>
        <h2 className={`${compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"} font-bold text-white`}>{race.name}</h2>
        <p className="text-sm text-zinc-300">{race.circuit}</p>
        <div className="flex flex-wrap gap-2">
          <Badge>{statusText}</Badge>
          <Badge tone="neutral">{weekendLabel}</Badge>
          <Badge tone="neutral">Round {race.round}</Badge>
        </div>
      </div>
      <TrackPreview race={race} variant={compact ? "card" : "hero"} />
    </RacingShell>
  );
}
