"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { DriverPickerGrid } from "@/components/predictions/driver-picker-grid";
import { PredictionSummary } from "@/components/predictions/prediction-summary";
import { PredictionTargetCard } from "@/components/predictions/prediction-target-card";
import { RaceSpotlight } from "@/components/races/race-spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getActiveDrivers } from "@/lib/domain/drivers";
import { getCountryFlag } from "@/lib/domain/flags";
import { getJulyTestRaces, getNextRace, getRaceById, getRaceStatus } from "@/lib/domain/races";
import { createEmptyPrediction, isPredictionLocked } from "@/lib/domain/predictions";
import { readPredictionDraft, writePredictionDraft } from "@/lib/storage/local-draft";
import { teams2026 } from "@/data/teams";
import type { Prediction } from "@/types";

const LOCAL_PLAYER_ID = "local-player";
const LOCAL_LEAGUE_ID = "local-alpha";

const targetOrder = ["p1", "p2", "p3", "pole", "fastest"] as const;
type TargetKey = (typeof targetOrder)[number];

const targetLabels: Record<TargetKey, string> = {
  p1: "🥇 P1",
  p2: "🥈 P2",
  p3: "🥉 P3",
  pole: "⚡ Pole",
  fastest: "🟣 Meilleur tour",
};

export function PredictionsPage() {
  const drivers = useMemo(() => getActiveDrivers(), []);
  const julyRaces = useMemo(() => getJulyTestRaces(), []);
  const fallbackRace = getNextRace();

  const [activeTarget, setActiveTarget] = useState<TargetKey>("p1");
  const [selectedRaceId, setSelectedRaceId] = useState<string>(julyRaces[0]?.id ?? fallbackRace?.id ?? "");
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const selectedRace = getRaceById(selectedRaceId) ?? julyRaces[0] ?? fallbackRace;

  useEffect(() => {
    if (!selectedRace) return;
    const draft = readPredictionDraft(selectedRace.id);
    setPrediction(draft ?? createEmptyPrediction(selectedRace.id, LOCAL_LEAGUE_ID, LOCAL_PLAYER_ID));
    setMessage(null);
  }, [selectedRace]);

  if (!selectedRace || !prediction) {
    return (
      <Card className="grid min-h-[240px] place-items-center">
        <p className="text-sm text-zinc-400">Aucune course de juillet disponible.</p>
      </Card>
    );
  }

  const currentPrediction = prediction;
  const status = getRaceStatus(selectedRace);
  const locked = isPredictionLocked(currentPrediction, selectedRace);
  const complete = isCompletePrediction(currentPrediction);
  const selectedForTarget = getSelectedDriverId(currentPrediction, activeTarget);
  const disabledDriverIds =
    activeTarget === "p1" || activeTarget === "p2" || activeTarget === "p3"
      ? currentPrediction.podium.filter((id) => id && id !== selectedForTarget)
      : [];
  const hasDuplicatePodium =
    new Set(currentPrediction.podium.filter(Boolean)).size !== currentPrediction.podium.filter(Boolean).length;

  function handleSelectDriver(driverId: string) {
    const toggled = getSelectedDriverId(currentPrediction, activeTarget) === driverId ? "" : driverId;

    if (activeTarget === "p1") {
      setPrediction({ ...currentPrediction, podium: [toggled, currentPrediction.podium[1], currentPrediction.podium[2]] });
      if (toggled) setActiveTarget("p2");
    } else if (activeTarget === "p2") {
      setPrediction({ ...currentPrediction, podium: [currentPrediction.podium[0], toggled, currentPrediction.podium[2]] });
      if (toggled) setActiveTarget("p3");
    } else if (activeTarget === "p3") {
      setPrediction({ ...currentPrediction, podium: [currentPrediction.podium[0], currentPrediction.podium[1], toggled] });
      if (toggled) setActiveTarget("pole");
    } else if (activeTarget === "pole") {
      setPrediction({ ...currentPrediction, poleDriverId: toggled });
      if (toggled) setActiveTarget("fastest");
    } else {
      setPrediction({ ...currentPrediction, fastestLapDriverId: toggled });
    }

    setMessage(null);
  }

  function savePrediction() {
    if (locked) {
      setMessage("Pronostics verrouillés pour cette course.");
      return;
    }
    if (hasDuplicatePodium) {
      setMessage("Chaque pilote doit être unique sur le podium.");
      return;
    }

    const now = new Date().toISOString();
    const toSave: Prediction = {
      ...currentPrediction,
      source: "local",
      submittedAt: currentPrediction.submittedAt ?? now,
      updatedAt: now,
      locked: false,
    };

    writePredictionDraft(toSave);
    setPrediction(toSave);
    setMessage("Prono sauvegardé sur cet appareil ✅");
  }

  return (
    <div className="space-y-5">
      <RaceSpotlight race={selectedRace} statusText={statusToLabel(status)} compact />

      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-300">Course de test (juillet)</h2>
          <Badge tone="neutral">Alpha locale</Badge>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {julyRaces.map((race) => (
            <button
              key={race.id}
              type="button"
              onClick={() => setSelectedRaceId(race.id)}
              className={`rounded-2xl border px-3 py-2 text-left text-sm transition-colors ${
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

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-white">Pronostic course</h2>
            <Badge tone={locked ? "warning" : "success"}>{locked ? "Verrouillé" : "Ouvert"}</Badge>
          </div>

          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {targetOrder.map((target) => (
              <PredictionTargetCard
                key={target}
                label={targetLabels[target]}
                value={getDriverDisplayName(drivers, getSelectedDriverId(currentPrediction, target))}
                active={activeTarget === target}
                disabled={locked}
                onClick={() => setActiveTarget(target)}
              />
            ))}
          </div>

          <p className="text-xs text-zinc-400">
            Cible active : <span className="font-semibold text-racing-glow">{targetLabels[activeTarget]}</span>
          </p>

          <DriverPickerGrid
            drivers={drivers}
            teams={teams2026}
            selectedDriverIds={selectedForTarget ? [selectedForTarget] : []}
            disabledDriverIds={disabledDriverIds}
            onSelectDriver={handleSelectDriver}
            mode={activeTarget === "pole" || activeTarget === "fastest" ? "single" : "podium"}
          />

          <div className="grid gap-2 sm:grid-cols-2">
            <Button fullWidth size="lg" onClick={savePrediction} disabled={locked || hasDuplicatePodium}>
              Sauvegarder mon prono
            </Button>
            <Link href="/resultats">
              <Button fullWidth size="lg" variant="ghost">
                Voir mon prono
              </Button>
            </Link>
          </div>
        </Card>

        <div className="space-y-4">
          <PredictionSummary prediction={currentPrediction} drivers={drivers} />

          <Card className="space-y-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-400">État local</h3>
            <p className="text-sm text-zinc-200">
              {prediction.submittedAt
                ? "Prono sauvegardé sur cet appareil"
                : "Aucun prono sauvegardé pour cette course"}
            </p>
            {currentPrediction.updatedAt ? (
              <p className="text-xs text-zinc-400">
                Dernière sauvegarde : {new Date(currentPrediction.updatedAt).toLocaleString("fr-FR")}
              </p>
            ) : null}
            <p className="text-xs text-zinc-400">État : {complete ? "Complet" : "Incomplet"}</p>
          </Card>

          {message ? (
            <Card className={message.includes("✅") ? "border-emerald-400/30 bg-emerald-500/10" : "border-amber-400/30 bg-amber-500/10"}>
              <p className="text-sm text-white">{message}</p>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function getSelectedDriverId(prediction: Prediction, target: TargetKey): string {
  if (target === "p1") return prediction.podium[0];
  if (target === "p2") return prediction.podium[1];
  if (target === "p3") return prediction.podium[2];
  if (target === "pole") return prediction.poleDriverId;
  return prediction.fastestLapDriverId;
}

function getDriverDisplayName(drivers: ReturnType<typeof getActiveDrivers>, driverId: string): string {
  if (!driverId) return "";
  return drivers.find((driver) => driver.id === driverId)?.displayName ?? "Pilote inconnu";
}

function isCompletePrediction(prediction: Prediction): boolean {
  return Boolean(
    prediction.podium[0] &&
      prediction.podium[1] &&
      prediction.podium[2] &&
      prediction.poleDriverId &&
      prediction.fastestLapDriverId
  );
}

function statusToLabel(status: "upcoming" | "open" | "locked" | "done"): string {
  if (status === "open") return "Prono ouvert";
  if (status === "locked") return "Prono verrouillé";
  if (status === "done") return "Résultat en attente";
  return "Préparation GP";
}
