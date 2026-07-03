"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { demoLeagueMembers, demoOfficialResults, demoProfiles } from "@/data/demo";
import { findDriverById } from "@/lib/domain/drivers";
import { getNextRace } from "@/lib/domain/races";
import { calculateScore } from "@/lib/domain/scoring";
import { readPredictionDraft } from "@/lib/storage/local-draft";
import { RaceSpotlight } from "@/components/races/race-spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";
import type { Prediction, ScoreBreakdown } from "@/types";

const FALLBACK_PREDICTION: Prediction = {
  raceId: "2026-austria",
  leagueId: "demo-league",
  playerId: "demo-player",
  podium: ["drv-nor", "drv-ver", "drv-lec"],
  poleDriverId: "drv-lec",
  fastestLapDriverId: "drv-nor",
  source: "local",
  submittedAt: "2026-06-27T10:00:00.000Z",
  updatedAt: "2026-06-27T10:00:00.000Z",
  locked: true,
};

export function ResultsPage() {
  const nextRace = getNextRace();
  const officialResult = demoOfficialResults[0];
  const me = demoProfiles[0];
  const rankDemo = demoLeagueMembers.find((member) => member.me)?.rank ?? 3;

  const [prediction, setPrediction] = useState<Prediction>(FALLBACK_PREDICTION);
  const [score, setScore] = useState<ScoreBreakdown | null>(null);

  useEffect(() => {
    if (!nextRace) return;
    const localPrediction = readPredictionDraft(nextRace.id);
    const selected = localPrediction ?? FALLBACK_PREDICTION;
    setPrediction(selected);
    setScore(calculateScore(selected, officialResult));
  }, [nextRace, officialResult]);

  if (!nextRace || !score) {
    return (
      <Card className="grid min-h-[220px] place-items-center">
        <p className="text-sm text-zinc-400">Résultats indisponibles pour le moment.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <RaceSpotlight race={nextRace} statusText="Résultats demo" />

      <RacingShell className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <HeroStat title="Score total" value={`${score.total} / ${score.max}`} tone="danger" />
        <HeroStat title="Rang demo" value={`#${rankDemo}`} />
        <HeroStat title="Joueur" value={me?.displayName ?? "Toi"} />
        <HeroStat title="Mode" value={prediction.submittedAt ? "Prono sauvegardé" : "Prono demo"} />
      </RacingShell>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <SectionHeader title="Résultat officiel demo" />
          {officialResult.podium.map((driverId, index) => (
            <ResultRow key={`${driverId}-${index}`} label={`P${index + 1}`} driverId={driverId} />
          ))}
          <ResultRow label="Pole" driverId={officialResult.poleDriverId} />
          <ResultRow label="Meilleur tour" driverId={officialResult.fastestLapDriverId} />
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="Ton prono" description={prediction.submittedAt ? "Depuis localStorage" : "Fallback demo"} />
          {prediction.podium.map((driverId, index) => (
            <ResultRow key={`${driverId}-${index}`} label={`P${index + 1}`} driverId={driverId} />
          ))}
          <ResultRow label="Pole" driverId={prediction.poleDriverId} />
          <ResultRow label="Meilleur tour" driverId={prediction.fastestLapDriverId} />
        </Card>
      </div>

      <Card className="space-y-3">
        <SectionHeader title="Breakdown des points" />
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <BreakdownBadge label="P1" value={score.p1Points} />
          <BreakdownBadge label="P2" value={score.p2Points} />
          <BreakdownBadge label="P3" value={score.p3Points} />
          <BreakdownBadge label="Podium désordonné" value={score.podiumMisplacedPoints} />
          <BreakdownBadge label="Pole" value={score.polePoints} />
          <BreakdownBadge label="Meilleur tour" value={score.fastestLapPoints} />
          <BreakdownBadge label="Bonus podium parfait" value={score.bonusPerfectPodium} />
          <BreakdownBadge label="Total" value={score.total} highlight />
        </div>
        <ul className="space-y-1 text-sm text-zinc-300">
          {score.details.map((line) => (
            <li key={line} className="rounded-xl bg-white/5 px-3 py-2">
              {line}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="space-y-3">
        <SectionHeader title="Carte partage" description="Simple, visuelle, prête pour un copier-coller." />
        <div className="rounded-2xl border border-racing/30 bg-racing/10 p-4">
          <p className="text-sm text-zinc-100">
            {me?.displayName} marque <strong className="text-white">{score.total} pts</strong> sur {nextRace.short}. #monpetitgp
          </p>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Link href="/classement">
            <Button fullWidth variant="ghost">
              Voir le classement
            </Button>
          </Link>
          <Link href="/pronostics">
            <Button fullWidth>Faire le prochain prono</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

interface HeroStatProps {
  title: string;
  value: string;
  tone?: "neutral" | "danger";
}

function HeroStat({ title, value, tone = "neutral" }: HeroStatProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-3">
      <p className="text-xs uppercase tracking-[0.15em] text-zinc-400">{title}</p>
      <p className={`mt-1 text-xl font-black ${tone === "danger" ? "text-racing-glow" : "text-white"}`}>{value}</p>
    </div>
  );
}

interface ResultRowProps {
  label: string;
  driverId: string;
}

function ResultRow({ label, driverId }: ResultRowProps) {
  const driver = findDriverById(driverId);

  return (
    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm">
      <span className="text-zinc-400">{label}</span>
      <span className="font-semibold text-white">{driver?.displayName ?? driverId}</span>
    </div>
  );
}

interface BreakdownBadgeProps {
  label: string;
  value: number;
  highlight?: boolean;
}

function BreakdownBadge({ label, value, highlight = false }: BreakdownBadgeProps) {
  return (
    <div
      className={`rounded-xl border px-3 py-2 text-center ${
        highlight ? "border-racing/35 bg-racing/10" : "border-white/10 bg-white/5"
      }`}
    >
      <p className="text-[11px] uppercase tracking-[0.14em] text-zinc-400">{label}</p>
      <p className="mt-1 text-lg font-bold text-white">{value}</p>
      {highlight ? <Badge tone="danger">Pts</Badge> : null}
    </div>
  );
}
