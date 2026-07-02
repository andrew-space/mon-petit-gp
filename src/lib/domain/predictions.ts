import type { Prediction, Race } from "@/types";

export function createEmptyPrediction(raceId: string, leagueId: string, playerId: string): Prediction {
  return {
    raceId,
    leagueId,
    playerId,
    podium: ["", "", ""],
    poleDriverId: "",
    fastestLapDriverId: "",
    source: "local",
    submittedAt: null,
    updatedAt: new Date().toISOString(),
    locked: false,
  };
}

export function isPredictionComplete(prediction: Prediction): boolean {
  return (
    prediction.podium[0].length > 0 &&
    prediction.podium[1].length > 0 &&
    prediction.podium[2].length > 0 &&
    prediction.poleDriverId.length > 0 &&
    prediction.fastestLapDriverId.length > 0
  );
}

export function isPredictionLocked(prediction: Prediction, race: Race, now: Date = new Date()): boolean {
  if (prediction.locked) return true;
  return new Date(race.deadlineAt) <= now;
}
