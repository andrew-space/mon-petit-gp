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

/** Race currently in attention window (open or locked). */
export function getCurrentRace(now: Date = new Date()): Race | undefined {
  return races.find((race) => {
    const status = getRaceStatus(race, now);
    return status === "open" || status === "locked";
  });
}

/** Next race to prepare (prefer current, fallback to upcoming). */
export function getNextRace(now: Date = new Date()): Race | undefined {
  return getCurrentRace(now) ?? getUpcomingRace(now);
}

/** July GP pack for local alpha test sessions. */
export function getJulyTestRaces(): Race[] {
  return races.filter((race) => race.season === 2026 && race.round >= 9 && race.round <= 11);
}

export function getRaceById(id: string): Race | undefined {
  return races.find((race) => race.id === id);
}
