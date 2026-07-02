"use client";

import { useEffect, useState } from "react";
import { calculateScore } from "@/lib/domain/scoring";
import { getNextRace } from "@/lib/domain/races";
import { findDriverById } from "@/lib/domain/drivers";
import { readPredictionDraft } from "@/lib/storage/local-draft";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { demoOfficialResults, demoProfiles } from "@/data/demo";
import type { Prediction, ScoreBreakdown } from "@/types";
import Link from "next/link";

/** Demo prediction — if no localStorage prno exists. */
const DEMO_PREDICTION: Prediction = {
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
  const myProfile = demoProfiles[0];
  const demoResult = demoOfficialResults[0];

  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [scoreBreakdown, setScoreBreakdown] = useState<ScoreBreakdown | null>(null);

  useEffect(() => {
    if (!nextRace) {
      setPrediction(null);
      return;
    }

    const draft = readPredictionDraft(nextRace.id);
    const toUse = draft || DEMO_PREDICTION;
    setPrediction(toUse);
    setScoreBreakdown(calculateScore(toUse, demoResult));
  }, [nextRace]);

  if (!scoreBreakdown || !prediction) {
    return (
      <PagePlaceholder
        eyebrow="Résultats"
        title="En attente de résultats officiels..."
        description="Les résultats du Grand Prix prochain s'afficheront ici avec votre score calculé."
      />
    );
  }

  return (
    <PagePlaceholder
      eyebrow="Résultats"
      title={`Résultats — ${nextRace?.name || "GP"}`}
      description="Voici le résultat officiel demo et votre score calculé."
    >
      <div className="grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        {/* Résultat officiel */}
        <section className="rounded-3xl border border-white/10 bg-card p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-400">
            Résultat officiel (démo)
          </h3>

          <div className="space-y-3">
            {demoResult.podium.map((driverId, i) => {
              const driver = findDriverById(driverId);
              const labels = ["🏆 P1", "🥈 P2", "🥉 P3"];
              return (
                <div key={i} className="rounded-2xl bg-muted p-3">
                  <p className="text-xs text-zinc-400">{labels[i]}</p>
                  <p className="mt-1 font-semibold text-white">
                    {driver?.displayName || driverId}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-5 space-y-3 border-t border-white/10 pt-5">
            <div className="rounded-2xl bg-muted p-3">
              <p className="text-xs text-zinc-400">⚡ Pole</p>
              <p className="mt-1 font-semibold text-white">
                {findDriverById(demoResult.poleDriverId)?.displayName || demoResult.poleDriverId}
              </p>
            </div>
            <div className="rounded-2xl bg-muted p-3">
              <p className="text-xs text-zinc-400">💜 Meilleur tour</p>
              <p className="mt-1 font-semibold text-white">
                {findDriverById(demoResult.fastestLapDriverId)?.displayName || demoResult.fastestLapDriverId}
              </p>
            </div>
          </div>
        </section>

        {/* Score breakdown */}
        <section className="rounded-3xl border border-white/10 bg-card p-5">
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-400">Votre score</h3>
            <span className="text-3xl font-black text-racing">
              {scoreBreakdown.total} <span className="text-base font-normal text-zinc-400">/ {scoreBreakdown.max}</span>
            </span>
          </div>

          {/* Point breakdown grid */}
          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {[
              { label: "P1", pts: scoreBreakdown.p1Points },
              { label: "P2", pts: scoreBreakdown.p2Points },
              { label: "P3", pts: scoreBreakdown.p3Points },
              { label: "Podium ±", pts: scoreBreakdown.podiumMisplacedPoints },
              { label: "Pole", pts: scoreBreakdown.polePoints },
              { label: "Fastest", pts: scoreBreakdown.fastestLapPoints },
            ].map(({ label, pts }) => (
              <div key={label} className="rounded-lg bg-muted p-3 text-center">
                <p className="text-xs font-semibold text-zinc-400">{label}</p>
                <p className={`mt-1 text-lg font-bold ${pts > 0 ? "text-racing" : "text-zinc-600"}`}>
                  {pts}
                </p>
              </div>
            ))}
          </div>

          {scoreBreakdown.bonusPerfectPodium > 0 && (
            <div className="mb-5 rounded-lg border border-racing/30 bg-racing/10 p-3 text-center text-sm font-semibold text-white">
              🎯 Bonus podium parfait · +{scoreBreakdown.bonusPerfectPodium} pts
            </div>
          )}

          {/* Details */}
          <div className="border-t border-white/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-3">Détails</p>
            <ul className="space-y-2">
              {scoreBreakdown.details.map((line, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                  <span className="mt-0.5 text-zinc-500">·</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-2">
            <Link
              href="/classement"
              className="flex-1 rounded-lg bg-white/10 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              📊 Classement
            </Link>
            <Link
              href="/pronostics"
              className="flex-1 rounded-lg bg-racing px-4 py-2 text-center text-sm font-semibold text-white hover:bg-red-700 transition-colors"
            >
              ➕ Pronostic suivant
            </Link>
          </div>
        </section>
      </div>
    </PagePlaceholder>
  );
}
