import { drivers2026 } from "@/data/drivers";
import { findTeamById } from "@/data/teams";
import type { Driver, Team } from "@/types";

export const drivers: Driver[] = drivers2026;

export function getActiveDrivers(): Driver[] {
  return drivers.filter((d) => d.active);
}

/** Alias — prefer getActiveDrivers() for UI lists. */
export function findDriverById(id: string): Driver | undefined {
  return drivers.find((d) => d.id === id);
}

export const getDriverById = findDriverById;

export function findDriverByNum(num: number): Driver | undefined {
  return drivers.find((d) => d.num === num);
}

export function getTeamById(id: string): Team | undefined {
  return findTeamById(id);
}
