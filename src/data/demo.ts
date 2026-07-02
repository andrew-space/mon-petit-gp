import type { League, LeagueMember, PlayerProfile, Skin } from "@/types";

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

/** Ligue de démo principale — équivalent du "Paddock des amis" du prototype legacy. */
export const demoLeague: League = {
  id: "league-amis",
  name: "Paddock des amis",
  slug: "paddock-des-amis",
  ownerId: "profile-me",
  inviteCode: "AMISGP",
  visibility: "private",
  season: 2026,
  skinId: "skin-default-midnight",
  color: "#E8001D",
  members: 7,
  active: true,
  createdAt: "2026-02-01T09:00:00.000Z",
};

/** Membres de la ligue de démo — données extraites du prototype legacy (LIGUE + LIGUE_MEMBERS). */
export const demoLeagueMembers: LeagueMember[] = [
  { id: "mbr-thomas", leagueId: "league-amis", profileId: "profile-thomas", displayName: "Thomas R.", initials: "TR", color: "#3671C6", role: "member", joinedAt: "2026-02-01T09:00:00.000Z", points: 187, rank: 1,  hits: ["podium", "pole", "fast"], me: false },
  { id: "mbr-julie",  leagueId: "league-amis", profileId: "profile-julie",  displayName: "Julie M.",  initials: "JM", color: "#FF8000", role: "member", joinedAt: "2026-02-01T09:00:00.000Z", points: 162, rank: 2,  hits: ["podium", "pole"],         me: false },
  { id: "mbr-me",     leagueId: "league-amis", profileId: "profile-me",     displayName: "Toi 🏎️",  initials: "MOI",color: "#E8001D", role: "owner",  joinedAt: "2026-02-01T09:00:00.000Z", points: 148, rank: 3,  hits: ["podium"],                 me: true  },
  { id: "mbr-marc",   leagueId: "league-amis", profileId: "profile-marc",   displayName: "Marc B.",   initials: "MB", color: "#27F4D2", role: "member", joinedAt: "2026-02-01T09:00:00.000Z", points: 131, rank: 4,  hits: ["pole"],                   me: false },
  { id: "mbr-sophia", leagueId: "league-amis", profileId: "profile-sophia", displayName: "Sophia K.", initials: "SK", color: "#358C75", role: "member", joinedAt: "2026-02-01T09:00:00.000Z", points: 119, rank: 5,  hits: [],                         me: false },
  { id: "mbr-karim",  leagueId: "league-amis", profileId: "profile-karim",  displayName: "Karim D.",  initials: "KD", color: "#A0A0A0", role: "member", joinedAt: "2026-02-01T09:00:00.000Z", points:  98, rank: 6,  hits: [],                         me: false },
  { id: "mbr-lea",    leagueId: "league-amis", profileId: "profile-lea",    displayName: "Léa P.",    initials: "LP", color: "#6692FF", role: "member", joinedAt: "2026-02-01T09:00:00.000Z", points:  74, rank: 7,  hits: [],                         me: false },
];

/** Toutes les ligues de démo — depuis DEFAULT_LEAGUES du prototype legacy. */
export const demoLeagues: League[] = [
  demoLeague,
  { id: "league-paddock",  name: "Paddock du vendredi",  slug: "paddock-du-vendredi",  ownerId: "profile-me", inviteCode: "PADDOCK",  visibility: "private", season: 2026, skinId: null, color: "#FF8000", members: 12, active: false, createdAt: "2026-02-01T09:00:00.000Z" },
  { id: "league-famille",  name: "Famille Grand Prix",   slug: "famille-grand-prix",   ownerId: "profile-me", inviteCode: "VROOM26",  visibility: "private", season: 2026, skinId: null, color: "#3671C6", members:  5, active: false, createdAt: "2026-02-01T09:00:00.000Z" },
];

/** Résultats démo de la saison — depuis SEASON_BASELINE du prototype legacy. */
export const demoSeasonBaseline = [
  { id: "2026-australia",  short: "Australie",  round:  1, pts:  9, rank: 4, note: "Départ correct" },
  { id: "2026-china",      short: "Chine",       round:  2, pts: 13, rank: 2, note: "Pole trouvée" },
  { id: "2026-japan",      short: "Japon",       round:  3, pts:  6, rank: 6, note: "Podium raté" },
  { id: "2026-miami",      short: "Miami",       round:  4, pts: 11, rank: 3, note: "Fastest lap sauvé" },
  { id: "2026-canada",     short: "Canada",      round:  5, pts:  8, rank: 5, note: "Week-end moyen" },
  { id: "2026-monaco",     short: "Monaco",      round:  6, pts: 15, rank: 1, note: "Premier gros coup" },
  { id: "2026-barcelona",  short: "Barcelone",   round:  7, pts:  4, rank: 7, note: "Course piégeuse" },
];

/** Scénarios de résultats officiels démo — depuis OFFICIAL_RESULTS_BANK du prototype legacy. */
export const demoOfficialResults = [
  { raceId: "2026-austria", podium: ["drv-nor", "drv-ver", "drv-pia"] as [string, string, string], pole: "drv-lec", fastestLap: "drv-ham", label: "Scénario McLaren fort",      official: false, publishedAt: "" },
  { raceId: "2026-austria", podium: ["drv-ver", "drv-nor", "drv-lec"] as [string, string, string], pole: "drv-ver", fastestLap: "drv-pia", label: "Scénario Verstappen solide", official: false, publishedAt: "" },
  { raceId: "2026-austria", podium: ["drv-pia", "drv-nor", "drv-rus"] as [string, string, string], pole: "drv-nor", fastestLap: "drv-lec", label: "Scénario chaos",             official: false, publishedAt: "" },
];
