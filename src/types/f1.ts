export type RaceStatus = "upcoming" | "open" | "locked" | "done";

export interface Team {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  color: string;
  accentColor?: string;
  code: string;
  constructorPointsSeason: number;
}

export interface Driver {
  id: string;
  num: number;
  code: string;
  firstName: string;
  lastName: string;
  displayName: string;
  teamId: string;
  teamName: string;
  teamColor: string;
  active: boolean;
  driverPointsSeason: number;
}

export interface Race {
  id: string;
  season: number;
  round: number;
  slug: string;
  short: string;
  name: string;
  circuit: string;
  countryCode: string;
  raceAt: string;
  deadlineAt: string;
  laps: number | string;
  length: string;
  vibe: string;
  trackSvgUrl: string;
  trackFallback: string;
  trackAsset?: string;
  status: RaceStatus;
}

export interface RaceResult {
  raceId: string;
  podium: [string, string, string];
  poleDriverId: string;
  fastestLapDriverId: string;
  publishedAt: string;
  official: boolean;
}
