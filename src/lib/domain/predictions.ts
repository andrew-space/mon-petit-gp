import type { Prediction } from "@/types";

export function createEmptyPrediction(raceId: string, leagueId: string, playerId: string): Prediction {
  return {
    id: `prediction-${leagueId}-${raceId}-${playerId}`,
    raceId,
    leagueId,
    playerId,
    p1: "",
    p2: "",
    p3: "",
    pole: "",
    fastestLap: "",
    source: "local",
    submittedAt: null,
    updatedAt: new Date().toISOString(),
    locked: false,
  };
}

export function isPredictionComplete(prediction: Prediction): boolean {
  return (
    prediction.p1.length > 0 &&
    prediction.p2.length > 0 &&
    prediction.p3.length > 0 &&
    prediction.pole.length > 0 &&
    prediction.fastestLap.length > 0
  );
}
