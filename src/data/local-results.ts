import type { RaceResult } from "@/types";

/**
 * Résultats locaux saisis manuellement pour l'alpha.
 * Laisser vide tant que le GP n'est pas terminé et validé.
 */
export const localRaceResults: Partial<Record<string, RaceResult>> = {
  // Exemple quand un GP est terminé :
  // "2026-great-britain": {
  //   raceId: "2026-great-britain",
  //   podium: ["drv-nor", "drv-ham", "drv-ver"],
  //   poleDriverId: "drv-rus",
  //   fastestLapDriverId: "drv-nor",
  //   publishedAt: "2026-07-05T18:00:00+02:00",
  //   official: true,
  // },
};

export function getLocalResultByRaceId(raceId: string): RaceResult | undefined {
  return localRaceResults[raceId];
}
