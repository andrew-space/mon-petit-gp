export type PredictionSource = "local" | "supabase";
export type LeagueVisibility = "private" | "friends";
export type LeagueRole = "owner" | "admin" | "member";
export type SkinRarity = "default" | "seasonal" | "premium";
export type SkinUnlockType = "included" | "achievement" | "premium";

/** Prediction: podium array + separate pole / fastest-lap picks. */
export interface Prediction {
  id?: string;
  raceId: string;
  leagueId: string;
  playerId: string;
  /** Ordered podium picks: [P1 driverId, P2 driverId, P3 driverId] */
  podium: [string, string, string];
  poleDriverId: string;
  fastestLapDriverId: string;
  source: PredictionSource;
  submittedAt: string | null;
  updatedAt: string;
  locked: boolean;
}

export interface ScoreBreakdown {
  /** Points for P1 pick (0 or 10) */
  p1Points: number;
  /** Points for P2 pick (0 or 8) */
  p2Points: number;
  /** Points for P3 pick (0 or 6) */
  p3Points: number;
  /** Points for podium picks that landed on the podium but at the wrong position (+3 each) */
  podiumMisplacedPoints: number;
  /** Points for pole position pick (0 or 5) */
  polePoints: number;
  /** Points for fastest lap pick (0 or 5) */
  fastestLapPoints: number;
  /** Bonus for all three podium picks in the exact correct order (0 or 10) */
  bonusPerfectPodium: number;
  /** Sum of all points for this race */
  total: number;
  /** Theoretical maximum (44) */
  max: number;
  /** Human-readable lines for display in the UI */
  details: string[];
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
