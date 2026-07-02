import { demoLeagueMembers, demoLeagues, demoProfiles, demoSkins } from "@/data/demo";
import type { League, LeagueMember, PlayerProfile, Skin } from "@/types";

export const leagueCatalog: League[] = demoLeagues;
export const leagueMembers: LeagueMember[] = demoLeagueMembers;
export const playerProfiles: PlayerProfile[] = demoProfiles;
export const skins: Skin[] = demoSkins;

export function findLeagueById(id: string): League | undefined {
  return leagueCatalog.find((league) => league.id === id);
}

export function findLeagueBySlug(slug: string): League | undefined {
  return leagueCatalog.find((league) => league.slug === slug);
}

export function getMembersForLeague(leagueId: string): LeagueMember[] {
  return leagueMembers.filter((m) => m.leagueId === leagueId);
}
