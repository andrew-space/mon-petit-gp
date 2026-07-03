import type { Race } from "@/types";
import Link from "next/link";
import type { Route } from "next";

import { TrackPreview } from "@/components/races/track-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCountryFlag } from "@/lib/domain/flags";

interface RaceCardProps {
  race: Race;
  ctaHref?: Route;
  ctaLabel?: string;
}

const statusTone: Record<Race["status"], "neutral" | "success" | "warning"> = {
  done: "neutral",
  upcoming: "neutral",
  open: "success",
  locked: "warning",
};

const statusLabel: Record<Race["status"], string> = {
  done: "Terminé",
  upcoming: "À venir",
  open: "Pronos ouverts",
  locked: "Verrouillé",
};

export function RaceCard({ race, ctaHref = "/pronostics", ctaLabel = "Jouer le GP" }: RaceCardProps) {
  const weekendStart = new Date(new Date(race.raceAt).getTime() - 2 * 24 * 60 * 60 * 1000);
  const weekendLabel = `${weekendStart.toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })} — ${new Date(race.raceAt).toLocaleDateString("fr-FR", { day: "2-digit", month: "short" })}`;

  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
            {getCountryFlag(race.countryCode)} {race.short}
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">{race.name}</h3>
          <p className="mt-0.5 text-sm text-zinc-300">{race.circuit}</p>
        </div>
        <Badge tone={statusTone[race.status]}>{statusLabel[race.status]}</Badge>
      </div>

      <TrackPreview race={race} variant="card" />

      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>Round {race.round}</span>
        <span>{weekendLabel}</span>
      </div>

      <Link href={ctaHref} className="mt-auto">
        <Button fullWidth>{ctaLabel}</Button>
      </Link>
    </Card>
  );
}
