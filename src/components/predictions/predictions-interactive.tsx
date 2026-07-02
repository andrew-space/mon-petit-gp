"use client";

import { useEffect, useState } from "react";
import { getActiveDrivers } from "@/lib/domain/drivers";
import { getNextRace } from "@/lib/domain/races";
import {
  createEmptyPrediction,
  isPredictionComplete,
  isPredictionLocked,
} from "@/lib/domain/predictions";
import {
  readPredictionDraft,
  writePredictionDraft,
  clearPredictionDraft,
  createDemoPrediction,
} from "@/lib/storage/local-draft";
import type { Prediction } from "@/types";
import Link from "next/link";

export function PredictionsInteractive() {
  const drivers = getActiveDrivers();
  const nextRace = getNextRace();

  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!nextRace) return;

    const draft = readPredictionDraft(nextRace.id);
    if (draft) {
      setPrediction(draft);
    } else {
      setPrediction(createDemoPrediction(nextRace.id));
    }
  }, [nextRace]);

  if (!nextRace) {
    return (
      <div className="rounded-3xl border border-white/10 bg-card p-6 text-center">
        <p className="text-zinc-400">Saison 2026 terminée 🏁</p>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="rounded-3xl border border-white/10 bg-card p-6 text-center">
        <p className="text-zinc-400">Chargement...</p>
      </div>
    );
  }

  const locked = isPredictionLocked(prediction, nextRace);
  const isComplete = isPredictionComplete(prediction);

  const updatePodium = (index: 0 | 1 | 2, driverId: string) => {
    // Empêcher le même pilote deux fois dans le podium
    const otherPicks = prediction.podium.filter((_, i) => i !== index);
    if (otherPicks.includes(driverId)) {
      setError("Ce pilote est déjà sélectionné ailleurs sur le podium");
      return;
    }
    setError(null);

    const newPodium = [...prediction.podium] as [string, string, string];
    newPodium[index] = driverId;
    setPrediction({ ...prediction, podium: newPodium });
    setSaved(false);
  };

  const handleSave = () => {
    if (!isComplete) {
      setError("Veuillez sélectionner tous les pilotes et picks spéciaux");
      return;
    }

    const toSave: Prediction = {
      ...prediction,
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    writePredictionDraft(toSave);
    setPrediction(toSave);
    setSaved(true);
    setError(null);

    setTimeout(() => setSaved(false), 3000);
  };

  const handleClear = () => {
    clearPredictionDraft(nextRace.id);
    setPrediction(createDemoPrediction(nextRace.id));
    setSaved(false);
    setError(null);
  };

  const podiumLabels = ["🏆 P1", "🥈 P2", "🥉 P3"];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
      {/* Sélecteurs de pilotes */}
      <section className="rounded-3xl border border-white/10 bg-card p-5">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-400">
          Sélectionnez vos picks
        </h2>

        {/* Podium */}
        <div className="space-y-3">
          {podiumLabels.map((label, i) => (
            <div key={i} className="space-y-1">
              <p className="text-xs font-semibold text-zinc-300">{label}</p>
              <select
                value={prediction.podium[i]}
                onChange={(e) => updatePodium(i as 0 | 1 | 2, e.target.value)}
                disabled={locked}
                className="w-full rounded-lg border border-white/10 bg-muted px-3 py-2 text-sm text-white placeholder-zinc-500 disabled:opacity-50"
              >
                <option value="">— Choisir un pilote —</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.displayName} ({d.code})
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Pole & Fastest */}
        <div className="mt-5 border-t border-white/10 pt-5">
          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-zinc-300">⚡ Pole position</p>
              <select
                value={prediction.poleDriverId}
                onChange={(e) => {
                  setPrediction({ ...prediction, poleDriverId: e.target.value });
                  setSaved(false);
                }}
                disabled={locked}
                className="w-full rounded-lg border border-white/10 bg-muted px-3 py-2 text-sm text-white placeholder-zinc-500 disabled:opacity-50"
              >
                <option value="">— Choisir —</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.displayName}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-semibold text-zinc-300">💜 Meilleur tour</p>
              <select
                value={prediction.fastestLapDriverId}
                onChange={(e) => {
                  setPrediction({ ...prediction, fastestLapDriverId: e.target.value });
                  setSaved(false);
                }}
                disabled={locked}
                className="w-full rounded-lg border border-white/10 bg-muted px-3 py-2 text-sm text-white placeholder-zinc-500 disabled:opacity-50"
              >
                <option value="">— Choisir —</option>
                {drivers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.displayName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Messages */}
        {error && <div className="mt-3 rounded-lg bg-red-500/10 p-2 text-xs text-red-300">{error}</div>}
        {saved && (
          <div className="mt-3 rounded-lg bg-green-500/10 p-2 text-xs text-green-300">
            ✅ Prono sauvegardé!
          </div>
        )}
        {locked && (
          <div className="mt-3 rounded-lg bg-amber-500/10 p-2 text-xs text-amber-300">
            🔒 Verrouillé — deadline passée
          </div>
        )}
      </section>

      {/* Récapitulatif & actions */}
      <aside className="rounded-3xl border border-white/10 bg-card p-5">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-zinc-400">
          Récapitulatif
        </h3>

        <div className="space-y-2 rounded-2xl bg-muted p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">P1</span>
            <span className="font-semibold text-white">
              {drivers.find((d) => d.id === prediction.podium[0])?.displayName || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">P2</span>
            <span className="font-semibold text-white">
              {drivers.find((d) => d.id === prediction.podium[1])?.displayName || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">P3</span>
            <span className="font-semibold text-white">
              {drivers.find((d) => d.id === prediction.podium[2])?.displayName || "—"}
            </span>
          </div>
          <div className="border-t border-white/10 pt-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Pole</span>
              <span className="font-semibold text-white">
                {drivers.find((d) => d.id === prediction.poleDriverId)?.displayName || "—"}
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-zinc-400">Fastest</span>
              <span className="font-semibold text-white">
                {drivers.find((d) => d.id === prediction.fastestLapDriverId)?.displayName || "—"}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <button
            onClick={handleSave}
            disabled={locked || !isComplete}
            className="w-full rounded-lg bg-racing px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 hover:bg-red-700 transition-colors"
          >
            💾 Sauvegarder
          </button>

          {prediction.submittedAt && (
            <p className="text-xs text-zinc-400">
              Sauvegardé le {new Date(prediction.submittedAt).toLocaleString("fr-FR")}
            </p>
          )}

          <div className="flex gap-2">
            <Link
              href="/resultats"
              className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-white/5 transition-colors"
            >
              📊 Résultats
            </Link>
            <button
              onClick={handleClear}
              className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-zinc-400 hover:bg-white/5 transition-colors"
            >
              🔄 Réinitialiser
            </button>
          </div>
        </div>

        {/* Scoring reference */}
        <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Points max</p>
          <ul className="space-y-1 text-xs text-zinc-300">
            <li>🏆 P1 exact : 10 pts</li>
            <li>🥈 P2 exact : 8 pts</li>
            <li>🥉 P3 exact : 6 pts</li>
            <li>⚡ Pole : 5 pts</li>
            <li>💜 Fastest : 5 pts</li>
            <li>🎯 Podium parfait bonus : +10 pts</li>
            <li className="font-semibold text-white">Total max : 44 pts</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
