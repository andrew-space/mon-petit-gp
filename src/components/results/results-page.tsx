"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { getLocalResultByRaceId } from "@/data/local-results";
import { findDriverById, getActiveDrivers } from "@/lib/domain/drivers";
import { getJulyTestRaces, getRaceById, getRaceStatus } from "@/lib/domain/races";
import { calculateScore } from "@/lib/domain/scoring";
import { readPredictionDraft } from "@/lib/storage/local-draft";
import { PredictionSummary } from "@/components/predictions/prediction-summary";
import { RaceSpotlight } from "@/components/races/race-spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeader } from "@/components/ui/section-header";
import { getCountryFlag } from "@/lib/domain/flags";
import type { Prediction, ScoreBreakdown } from "@/types";

export function ResultsPage() {
  const drivers = useMemo(() => getActiveDrivers(), []);
  const races = useMemo(() => getJulyTestRaces(), []);
  const [selectedRaceId, setSelectedRaceId] = useState(races[0]?.id ?? "");
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [score, setScore] = useState<ScoreBreakdown | null>(null);

  const selectedRace = getRaceById(selectedRaceId) ?? races[0];
  const raceResult = selectedRace ? getLocalResultByRaceId(selectedRace.id) : undefined;
  const raceStatus = selectedRace ? getRaceStatus(selectedRace) : "upcoming";

  useEffect(() => {
    if (!selectedRace) return;

    const localPrediction = readPredictionDraft(selectedRace.id);
    setPrediction(localPrediction);

    if (localPrediction && raceResult) {
      setScore(calculateScore(localPrediction, raceResult));
    } else {
      setScore(null);
    }
  }, [selectedRace, raceResult]);

  if (!selectedRace) {
    return (
      <Card className="grid min-h-[240px] place-items-center">
        <p className="text-sm text-zinc-400">Aucune course disponible pour juillet.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <RaceSpotlight race={selectedRace} statusText={resultStatusLabel(raceStatus, Boolean(raceResult))} compact />

      <Card className="space-y-3">
        <SectionHeader title="Course sélectionnée" description="Choisis la course pour vérifier ton prono local et l’état du calcul." />
        <div className="grid gap-2 sm:grid-cols-3">
          {races.map((race) => (
            <button
              key={race.id}
              type="button"
              onClick={() => setSelectedRaceId(race.id)}
              className={`rounded-2xl border px-3 py-2 text-left ${
                selectedRace.id === race.id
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
          <SectionHeader title="Mon prono" />
          {prediction ? (
            <>
              <PredictionSummary prediction={prediction} drivers={drivers} />
              <div className="space-y-1 text-xs text-zinc-400">
                <p>Sauvegardé : oui (sur cet appareil)</p>
                <p>Complet : {isComplete(prediction) ? "oui" : "non"}</p>
                <p>
                  Dernière sauvegarde :{" "}
                  {prediction.updatedAt ? new Date(prediction.updatedAt).toLocaleString("fr-FR") : "non disponible"}
                </p>
              </div>
            </>
          ) : (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-100">
              Aucun prono sauvegardé pour cette course.
            </div>
          )}
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="État du calcul" />
          {!raceResult ? (
            <div className="space-y-2 rounded-2xl border border-zinc-700 bg-zinc-900/70 p-4">
              <p className="text-sm font-semibold text-white">Résultat en attente</p>
              <p className="text-sm text-zinc-300">Le score sera calculé quand le résultat sera renseigné.</p>
            </div>
          ) : score && prediction ? (
            <div className="space-y-3">
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                <p className="text-sm font-semibold text-white">
                  Résultat local renseigné — score calculé : {score.total} / {score.max}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <BreakdownChip label="P1" value={score.p1Points} />
                <BreakdownChip label="P2" value={score.p2Points} />
                <BreakdownChip label="P3" value={score.p3Points} />
                <BreakdownChip label="Podium désordonné" value={score.podiumMisplacedPoints} />
                <BreakdownChip label="Pole" value={score.polePoints} />
                <BreakdownChip label="Meilleur tour" value={score.fastestLapPoints} />
                <BreakdownChip label="Bonus podium parfait" value={score.bonusPerfectPodium} />
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-100">
              Résultat local présent, mais aucun prono exploitable pour calculer le score.
            </div>
          )}
        </Card>
      </div>

      <Card className="space-y-3">
        <SectionHeader title="Ce qui marche dans l’alpha" />
        <ul className="grid gap-2 text-sm text-zinc-200 md:grid-cols-2">
          <li className="rounded-xl bg-white/5 px-3 py-2">Prono local sauvegardé</li>
          <li className="rounded-xl bg-white/5 px-3 py-2">Sélection pilote OK</li>
          <li className="rounded-xl bg-white/5 px-3 py-2">Vérification doublons podium OK</li>
          <li className="rounded-xl bg-white/5 px-3 py-2">Calcul score prêt</li>
          <li className="rounded-xl bg-white/5 px-3 py-2 md:col-span-2">
            Résultats réels à renseigner manuellement pour l’alpha (fichier local-results.ts)
          </li>
        </ul>
        <div className="grid gap-2 sm:grid-cols-2">
          <Link href="/pronostics">
            <Button fullWidth>Faire mon prono</Button>
          </Link>
          <Link href="/classement">
            <Button fullWidth variant="ghost">
              Ouvrir l’état classement
            </Button>
          </Link>
        </div>
      </Card>

      {raceResult ? (
        <Card className="space-y-2">
          <SectionHeader title="Résultat local configuré" />
          <div className="space-y-1 text-sm text-zinc-300">
            <p>P1: {findDriverById(raceResult.podium[0])?.displayName ?? raceResult.podium[0]}</p>
            <p>P2: {findDriverById(raceResult.podium[1])?.displayName ?? raceResult.podium[1]}</p>
            <p>P3: {findDriverById(raceResult.podium[2])?.displayName ?? raceResult.podium[2]}</p>
          </div>
          <Badge tone="neutral">Source: résultat renseigné localement</Badge>
        </Card>
      ) : null}
    </div>
  );
}

function isComplete(prediction: Prediction): boolean {
  return Boolean(
    prediction.podium[0] &&
      prediction.podium[1] &&
      prediction.podium[2] &&
      prediction.poleDriverId &&
      prediction.fastestLapDriverId
  );
}

function resultStatusLabel(raceStatus: "upcoming" | "open" | "locked" | "done", hasResult: boolean): string {
  if (hasResult) return "Résultat renseigné";
  if (raceStatus === "open") return "Prono ouvert";
  if (raceStatus === "locked") return "Prono verrouillé";
  return "Résultat en attente";
}

function BreakdownChip({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
      <p className="text-xs uppercase tracking-[0.13em] text-zinc-400">{label}</p>
      <p className="font-semibold text-white">{value}</p>
    </div>
  );
}
