import type { PlayerProfile, Skin } from "@/types";

// League and member demo data lives in demo-leagues.ts — re-exported here for backwards compat.
export {
  demoLeague,
  demoLeagueMembers,
  demoLeagues,
  demoSeasonBaseline,
} from "@/data/demo-leagues";

export const demoSkins: Skin[] = [
  {
    id: "skin-default-midnight",
    name: "Midnight Grid",
    slug: "midnight-grid",
    rarity: "default",
    unlockType: "included",
    theme: { accent: "#dc2626", background: "#09090b", surface: "#111114" },
  },
];

export const demoProfiles: PlayerProfile[] = [
  {
    id: "profile-me",
    username: "moi",
    displayName: "Toi 🏎️",
    avatarUrl: null,
    favoriteDriverId: "drv-lec",
    favoriteTeam: "Ferrari",
    skinId: "skin-default-midnight",
    bio: "Fan de week-ends à suspense et créateur de ligues entre amis.",
    createdAt: "2026-01-11T12:00:00.000Z",
  },
];

/** Scénarios de résultats officiels démo — depuis OFFICIAL_RESULTS_BANK du prototype legacy. */
export const demoOfficialResults = [
  { raceId: "2026-austria", podium: ["drv-nor", "drv-ver", "drv-pia"] as [string, string, string], poleDriverId: "drv-lec", fastestLapDriverId: "drv-ham", label: "Scénario McLaren fort",      official: false, publishedAt: "" },
  { raceId: "2026-austria", podium: ["drv-ver", "drv-nor", "drv-lec"] as [string, string, string], poleDriverId: "drv-ver", fastestLapDriverId: "drv-pia", label: "Scénario Verstappen solide", official: false, publishedAt: "" },
  { raceId: "2026-austria", podium: ["drv-pia", "drv-nor", "drv-rus"] as [string, string, string], poleDriverId: "drv-nor", fastestLapDriverId: "drv-lec", label: "Scénario chaos",             official: false, publishedAt: "" },
];
