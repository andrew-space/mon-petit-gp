import type { Prediction } from "@/types";

const predictionDraftPrefix = "mpgp:prediction-draft";

export function getPredictionDraftKey(raceId: string, leagueId: string): string {
  return `${predictionDraftPrefix}:${leagueId}:${raceId}`;
}

export function readPredictionDraft(raceId: string, leagueId: string): Prediction | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window.localStorage.getItem(getPredictionDraftKey(raceId, leagueId));
  if (!value) {
    return null;
  }

  return JSON.parse(value) as Prediction;
}

export function writePredictionDraft(prediction: Prediction): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(
    getPredictionDraftKey(prediction.raceId, prediction.leagueId),
    JSON.stringify(prediction)
  );
}
