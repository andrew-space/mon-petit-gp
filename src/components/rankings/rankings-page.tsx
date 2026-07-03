"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { getLocalResultByRaceId } from "@/data/local-results";
import { calculateScore } from "@/lib/domain/scoring";
import { getJulyTestRaces } from "@/lib/domain/races";
import { readPredictionDraft } from "@/lib/storage/local-draft";
import { PredictionSummary } from "@/components/predictions/prediction-summary";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";
import { getCountryFlag } from "@/lib/domain/flags";
import { getActiveDrivers } from "@/lib/domain/drivers";
import type { Prediction, ScoreBreakdown } from "@/types";

export function RankingsPage() {
  const races = useMemo(() => getJulyTestRaces(), []);
  const drivers = useMemo(() => getActiveDrivers(), []);

  const [selectedRaceId, setSelectedRaceId] = useState(races[0]?.id ?? "");
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [score, setScore] = useState<ScoreBreakdown | null>(null);

  useEffect(() => {
    if (!selectedRaceId) return;
    const localPrediction = readPredictionDraft(selectedRaceId);
    setPrediction(localPrediction);

    const result = getLocalResultByRaceId(selectedRaceId);
    if (localPrediction && result) {
      setScore(calculateScore(localPrediction, result));
    } else {
      setScore(null);
    }
  }, [selectedRaceId]);

  return (
    <div className="space-y-5">
      <RacingShell>
        <SectionHeader
          eyebrow="Classement"
          title="Classement multi-joueurs bientôt"
          description="Pour l’alpha de juillet, tu peux tester ton prono localement."
        />
      </RacingShell>

      <Card className="space-y-3">
        <SectionHeader title="Course suivie" />
        <div className="grid gap-2 sm:grid-cols-3">
          {races.map((race) => (
            <button
              key={race.id}
              type="button"
              onClick={() => setSelectedRaceId(race.id)}
              className={`rounded-2xl border px-3 py-2 text-left ${
                selectedRaceId === race.id
                  ? "border-racing bg-racing/15 text-white"
                  : "border-white/10 bg-zinc-900/70 text-zinc-300 hover:border-racing/40"
              }`}
            >
              <p className="font-semibold">
                {getCountryFlag(race.countryCode)} {race.circuit}
              </p>
              <p className="text-xs text-zinc-400">{race.short}</p>
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <SectionHeader title="Ton prono sauvegardé" />
          {prediction ? (
            <PredictionSummary prediction={prediction} drivers={drivers} />
          ) : (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-100">
              Aucun prono sauvegardé pour cette course.
            </div>
          )}
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="Ton score local" />
          {score ? (
            <div className="space-y-2">
              <p className="text-3xl font-black text-white">{score.total} pts</p>
              <p className="text-sm text-zinc-300">Calculé uniquement à partir du résultat local renseigné.</p>
            </div>
          ) : (
            <p className="rounded-2xl border border-zinc-700 bg-zinc-900/70 px-3 py-2 text-sm text-zinc-300">
              En attente des résultats.
            </p>
          )}
        </Card>
      </div>

      <Card className="space-y-3">
        <p className="text-sm text-zinc-300">
          Le classement multi-joueurs arrive avec les comptes. Cette page reste volontairement honnête : pas de faux
          joueurs, pas de faux points.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          <Link href="/pronostics">
            <Button fullWidth>Faire mon prono</Button>
          </Link>
          <Link href="/ligues">
            <Button fullWidth variant="ghost">
              Voir l’état des ligues
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
