export type PredictionSource = "local" | "supabase";
export type LeagueVisibility = "private" | "friends";
export type LeagueRole = "owner" | "admin" | "member";
export type SkinRarity = "default" | "seasonal" | "premium";
export type SkinUnlockType = "included" | "achievement" | "premium";

/** Flat prediction: one driver ID per pick target. */
export interface Prediction {
  id: string;
  raceId: string;
  leagueId: string;
  playerId: string;
  p1: string;
  p2: string;
  p3: string;
  pole: string;
  fastestLap: string;
  source: PredictionSource;
  submittedAt: string | null;
  updatedAt: string;
  locked: boolean;
}

export interface ScoreItem {
  target: "p1" | "p2" | "p3" | "pole" | "fastestLap";
  icon: string;
  label: string;
  driverId: string;
  officialDriverId: string;
  points: number;
  hit: boolean;
  exact: boolean;
}

export interface ScoreBreakdown {
  total: number;
  max: number;
  items: ScoreItem[];
}

export interface PlayerProfile {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string | null;
  favoriteDriverId: string | null;
  favoriteTeam: string | null;
  skinId: string | null;
  bio: string | null;
  createdAt: string;
}

export interface League {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  inviteCode: string;
  visibility: LeagueVisibility;
  season: number;
  skinId: string | null;
  color: string;
  members: number;
  active: boolean;
  createdAt: string;
}

export interface LeagueMember {
  id: string;
  leagueId: string;
  profileId: string;
  displayName: string;
  initials: string;
  color: string;
  role: LeagueRole;
  joinedAt: string;
  points: number;
  rank: number | null;
  hits: string[];
  me: boolean;
}

export interface Skin {
  id: string;
  name: string;
  slug: string;
  rarity: SkinRarity;
  unlockType: SkinUnlockType;
  theme: {
    accent: string;
    background: string;
    surface: string;
  };
}
