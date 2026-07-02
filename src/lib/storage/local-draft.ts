import type { Prediction } from "@/types";

const DEMO_PLAYER_ID = "demo-player";
const DEMO_LEAGUE_ID = "demo-league";

function getPredictionDraftKey(raceId: string): string {
  return `mpgp:prediction:${DEMO_LEAGUE_ID}:${raceId}`;
}

export function readPredictionDraft(raceId: string): Prediction | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = window.localStorage.getItem(getPredictionDraftKey(raceId));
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
    getPredictionDraftKey(prediction.raceId),
    JSON.stringify(prediction)
  );
}

export function clearPredictionDraft(raceId: string): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(getPredictionDraftKey(raceId));
}

/** Helper pour créer un prono démo lié au joueur demo. */
export function createDemoPrediction(raceId: string): Prediction {
  return {
    raceId,
    playerId: DEMO_PLAYER_ID,
    leagueId: DEMO_LEAGUE_ID,
    podium: ["", "", ""],
    poleDriverId: "",
    fastestLapDriverId: "",
    source: "local",
    submittedAt: null,
    updatedAt: new Date().toISOString(),
    locked: false,
  };
}
