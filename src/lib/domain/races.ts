import { races2026 } from "@/data/races";
import type { Race, RaceStatus } from "@/types";

export const races: Race[] = races2026;

export function getRaceStatus(race: Race, now: Date = new Date()): RaceStatus {
  const raceTime = new Date(race.raceAt);
  const deadline = new Date(race.deadlineAt);
  if (now > raceTime) return "done";
  if (now >= deadline) return "locked";
  const oneWeekBefore = new Date(deadline.getTime() - 7 * 24 * 60 * 60 * 1000);
  return now >= oneWeekBefore ? "open" : "upcoming";
}

export function getUpcomingRace(now: Date = new Date()): Race | undefined {
  return races.find((race) => {
    const s = getRaceStatus(race, now);
    return s === "upcoming" || s === "open";
  });
}

/** Alias for getUpcomingRace — returns the next open or upcoming race. */
export const getNextRace = getUpcomingRace;

export function getRaceById(id: string): Race | undefined {
  return races.find((race) => race.id === id);
}
