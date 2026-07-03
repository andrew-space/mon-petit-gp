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
import { getNextRace } from "@/lib/domain/races";
import { createEmptyPrediction, isPredictionLocked } from "@/lib/domain/predictions";
import { createDemoPrediction, readPredictionDraft, writePredictionDraft } from "@/lib/storage/local-draft";
import { teams2026 } from "@/data/teams";
import type { Prediction } from "@/types";

const DEMO_PLAYER_ID = "demo-player";
const DEMO_LEAGUE_ID = "demo-league";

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
  const nextRace = getNextRace();
  const drivers = useMemo(() => getActiveDrivers(), []);

  const [activeTarget, setActiveTarget] = useState<TargetKey>("p1");
  const [prediction, setPrediction] = useState<Prediction | null>(null);
  const [saved, setSaved] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!nextRace) return;
    const draft = readPredictionDraft(nextRace.id);
    setPrediction(
      draft ??
        createEmptyPrediction(nextRace.id, DEMO_LEAGUE_ID, DEMO_PLAYER_ID) ??
        createDemoPrediction(nextRace.id)
    );
  }, [nextRace]);

  if (!nextRace || !prediction) {
    return (
      <Card className="grid min-h-[220px] place-items-center">
        <p className="text-sm text-zinc-400">Aucun GP actif pour pronostiquer.</p>
      </Card>
    );
  }

  const currentPrediction = prediction;
  const locked = isPredictionLocked(currentPrediction, nextRace);
  const podiumSet = new Set(currentPrediction.podium.filter(Boolean));
  const hasDuplicatePodium = podiumSet.size !== currentPrediction.podium.filter(Boolean).length;
  const complete = Boolean(
    currentPrediction.podium[0] &&
      currentPrediction.podium[1] &&
      currentPrediction.podium[2] &&
      currentPrediction.poleDriverId &&
      currentPrediction.fastestLapDriverId
  );

  const selectedForTarget = getSelectedDriverId(currentPrediction, activeTarget);
  const disabledDriverIds =
    activeTarget === "p1" || activeTarget === "p2" || activeTarget === "p3"
      ? currentPrediction.podium.filter((driverId) => driverId && driverId !== selectedForTarget)
      : [];

  function setTargetDriver(target: TargetKey, driverId: string) {
    const toggled = getSelectedDriverId(currentPrediction, target) === driverId ? "" : driverId;
    setSaved(false);
    setMessage(null);

    if (target === "p1") {
      setPrediction({ ...currentPrediction, podium: [toggled, currentPrediction.podium[1], currentPrediction.podium[2]] });
      return;
    }
    if (target === "p2") {
      setPrediction({ ...currentPrediction, podium: [currentPrediction.podium[0], toggled, currentPrediction.podium[2]] });
      return;
    }
    if (target === "p3") {
      setPrediction({ ...currentPrediction, podium: [currentPrediction.podium[0], currentPrediction.podium[1], toggled] });
      return;
    }
    if (target === "pole") {
      setPrediction({ ...currentPrediction, poleDriverId: toggled });
      return;
    }

    setPrediction({ ...currentPrediction, fastestLapDriverId: toggled });
  }

  function savePrediction() {
    if (locked) {
      setMessage("Pronostics verrouillés pour ce GP.");
      return;
    }
    if (hasDuplicatePodium) {
      setMessage("Un pilote ne peut pas apparaître deux fois sur le podium.");
      return;
    }
    if (!complete) {
      setMessage("Complète tous les choix avant de sauvegarder.");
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
    setSaved(true);
    setMessage("Prono sauvegardé localement ✅");
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="space-y-5">
      <RaceSpotlight race={nextRace} statusText={locked ? "Pronos verrouillés" : "Pronos ouverts"} />

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="space-y-4 overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-semibold text-white">Choisis ta cible active</h2>
            <Badge tone={locked ? "warning" : "success"}>{locked ? "Locked" : "Open"}</Badge>
          </div>

          <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
            {targetOrder.map((target) => (
              <PredictionTargetCard
                key={target}
                label={targetLabels[target]}
                value={getDriverDisplayName(drivers, getSelectedDriverId(prediction, target))}
                active={activeTarget === target}
                disabled={locked}
                onClick={() => setActiveTarget(target)}
              />
            ))}
          </div>

          <p className="text-xs text-zinc-400">
            Étape active : <span className="font-semibold text-racing-glow">{targetLabels[activeTarget]}</span>
          </p>

          <DriverPickerGrid
            drivers={drivers}
            teams={teams2026}
            selectedDriverIds={selectedForTarget ? [selectedForTarget] : []}
            disabledDriverIds={disabledDriverIds}
            onSelectDriver={(driverId) => setTargetDriver(activeTarget, driverId)}
            mode={activeTarget === "pole" || activeTarget === "fastest" ? "single" : "podium"}
          />
        </Card>

        <div className="space-y-4">
          <PredictionSummary prediction={currentPrediction} drivers={drivers} />

          {message ? (
            <Card className={saved ? "border-emerald-400/30 bg-emerald-500/10" : "border-amber-400/30 bg-amber-500/10"}>
              <p className="text-sm text-white">{message}</p>
            </Card>
          ) : null}

          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            <Button fullWidth size="lg" onClick={savePrediction} disabled={locked || hasDuplicatePodium || !complete}>
              Sauvegarder mon prono
            </Button>
            <Link href="/resultats">
              <Button fullWidth size="lg" variant="ghost">
                Voir mes résultats
              </Button>
            </Link>
          </div>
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

function getDriverDisplayName(
  drivers: ReturnType<typeof getActiveDrivers>,
  driverId: string
): string {
  if (!driverId) return "";
  return drivers.find((driver) => driver.id === driverId)?.displayName ?? "Pilote inconnu";
}
