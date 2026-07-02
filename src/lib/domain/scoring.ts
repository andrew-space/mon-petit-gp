import type { Prediction, RaceResult, ScoreBreakdown, ScoreItem } from "@/types";

/**
 * Règles de points — extraites du prototype legacy V56.
 * Voir docs/SCORING_RULES.md pour le détail complet.
 */
export const SCORING_RULES = {
  p1: 7,
  p2: 5,
  p3: 3,
  podiumWrongPlace: 1,
  pole: 5,
  fastestLap: 3,
  max: 23,
} as const;

const PODIUM_TARGETS = ["p1", "p2", "p3"] as const;
const PODIUM_EXACT_PTS = [SCORING_RULES.p1, SCORING_RULES.p2, SCORING_RULES.p3] as const;
const PODIUM_ICONS = ["🏆", "🥈", "🥉"] as const;
const PODIUM_LABELS = ["Vainqueur", "2e place", "3e place"] as const;

export function calculateScore(prediction: Prediction, result: RaceResult): ScoreBreakdown {
  const picks = [prediction.p1, prediction.p2, prediction.p3] as const;
  const items: ScoreItem[] = [];

  picks.forEach((driverId, index) => {
    const exact = driverId === result.podium[index];
    const onPodium = result.podium.includes(driverId);
    const points = exact ? PODIUM_EXACT_PTS[index] : onPodium ? SCORING_RULES.podiumWrongPlace : 0;

    items.push({
      target: PODIUM_TARGETS[index],
      icon: PODIUM_ICONS[index],
      label: PODIUM_LABELS[index],
      driverId,
      officialDriverId: result.podium[index],
      points,
      hit: points > 0,
      exact,
    });
  });

  const poleExact = prediction.pole === result.pole;
  items.push({
    target: "pole",
    icon: "⚡",
    label: "Pole position",
    driverId: prediction.pole,
    officialDriverId: result.pole,
    points: poleExact ? SCORING_RULES.pole : 0,
    hit: poleExact,
    exact: poleExact,
  });

  const fastExact = prediction.fastestLap === result.fastestLap;
  items.push({
    target: "fastestLap",
    icon: "💜",
    label: "Meilleur tour",
    driverId: prediction.fastestLap,
    officialDriverId: result.fastestLap,
    points: fastExact ? SCORING_RULES.fastestLap : 0,
    hit: fastExact,
    exact: fastExact,
  });

  return {
    total: items.reduce((sum, item) => sum + item.points, 0),
    max: SCORING_RULES.max,
    items,
  };
}
