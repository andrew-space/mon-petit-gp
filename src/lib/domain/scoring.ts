import type { Prediction, RaceResult, ScoreBreakdown } from "@/types";

/**
 * Règles de points — MVP Mon Petit GP.
 * Voir docs/SCORING_RULES.md pour le détail complet et la justification produit.
 */
export const SCORING_RULES = {
  p1: 10,
  p2: 8,
  p3: 6,
  podiumWrongPlace: 3,
  pole: 5,
  fastestLap: 5,
  bonusPerfectPodium: 10,
  max: 44,
} as const;

const EXACT_PTS = [SCORING_RULES.p1, SCORING_RULES.p2, SCORING_RULES.p3] as const;
const POSITION_LABELS = ["P1 (Vainqueur)", "P2 (2e place)", "P3 (3e place)"] as const;

/** Pure function — no side effects, no external dependencies. */
export function calculateScore(prediction: Prediction, result: RaceResult): ScoreBreakdown {
  const picks = prediction.podium;
  const official = result.podium;

  let p1Points = 0;
  let p2Points = 0;
  let p3Points = 0;
  let podiumMisplacedPoints = 0;
  const details: string[] = [];

  picks.forEach((driverId, index) => {
    const exact = driverId === official[index];
    const onPodium = !exact && official.includes(driverId);

    if (exact) {
      const pts = EXACT_PTS[index];
      if (index === 0) p1Points = pts;
      else if (index === 1) p2Points = pts;
      else p3Points = pts;
      details.push(`${POSITION_LABELS[index]} exact → +${pts} pts`);
    } else if (onPodium) {
      podiumMisplacedPoints += SCORING_RULES.podiumWrongPlace;
      details.push(`${POSITION_LABELS[index]} : pilote sur le podium, mauvaise place → +${SCORING_RULES.podiumWrongPlace} pts`);
    } else {
      details.push(`${POSITION_LABELS[index]} : absent du podium → 0 pt`);
    }
  });

  const perfectPodium = picks.every((driverId, i) => driverId === official[i]);
  const bonusPerfectPodium = perfectPodium ? SCORING_RULES.bonusPerfectPodium : 0;
  if (bonusPerfectPodium > 0) {
    details.push(`🎯 Podium parfait dans l'ordre → +${bonusPerfectPodium} pts`);
  }

  const poleExact = prediction.poleDriverId === result.poleDriverId;
  const polePoints = poleExact ? SCORING_RULES.pole : 0;
  details.push(poleExact
    ? `⚡ Pole position exacte → +${polePoints} pts`
    : `⚡ Pole position ratée → 0 pt`
  );

  const fastestExact = prediction.fastestLapDriverId === result.fastestLapDriverId;
  const fastestLapPoints = fastestExact ? SCORING_RULES.fastestLap : 0;
  details.push(fastestExact
    ? `💜 Meilleur tour exact → +${fastestLapPoints} pts`
    : `💜 Meilleur tour raté → 0 pt`
  );

  const total = p1Points + p2Points + p3Points + podiumMisplacedPoints + bonusPerfectPodium + polePoints + fastestLapPoints;

  return {
    p1Points,
    p2Points,
    p3Points,
    podiumMisplacedPoints,
    polePoints,
    fastestLapPoints,
    bonusPerfectPodium,
    total,
    max: SCORING_RULES.max,
    details,
  };
}
