import type { Team } from "@/types";

/** 11 constructors — saison 2026. Ordre = classement constructeurs après le GP d'Autriche (round 8). */
export const teams2026: Team[] = [
  { id: "team-mercedes",     name: "Mercedes",      shortName: "Mercedes",  slug: "mercedes",      color: "#27F4D2", accentColor: "#1DC9B1", code: "MER", constructorPointsSeason: 302 },
  { id: "team-ferrari",      name: "Ferrari",       shortName: "Ferrari",   slug: "ferrari",       color: "#E8002D", accentColor: "#B30022", code: "FER", constructorPointsSeason: 204 },
  { id: "team-mclaren",      name: "McLaren",       shortName: "McLaren",   slug: "mclaren",       color: "#FF8000", accentColor: "#CC6600", code: "MCL", constructorPointsSeason: 159 },
  { id: "team-red-bull",     name: "Red Bull",      shortName: "Red Bull",  slug: "red-bull",      color: "#3671C6", accentColor: "#2856A8", code: "RBR", constructorPointsSeason: 115 },
  { id: "team-alpine",       name: "Alpine",        shortName: "Alpine",    slug: "alpine",        color: "#0093CC", accentColor: "#0072A3", code: "ALP", constructorPointsSeason:  57 },
  { id: "team-racing-bulls", name: "Racing Bulls",  shortName: "VCARB",     slug: "racing-bulls",  color: "#6692FF", accentColor: "#4D73CC", code: "RB",  constructorPointsSeason:  44 },
  { id: "team-haas",         name: "Haas",          shortName: "Haas",      slug: "haas",          color: "#B6BABD", accentColor: "#8A8E90", code: "HAS", constructorPointsSeason:  21 },
  { id: "team-williams",     name: "Williams",      shortName: "Williams",  slug: "williams",      color: "#37BEDD", accentColor: "#2A99B8", code: "WIL", constructorPointsSeason:  11 },
  { id: "team-audi",         name: "Audi",          shortName: "Audi",      slug: "audi",          color: "#A0A0A0", accentColor: "#808080", code: "AUD", constructorPointsSeason:   2 },
  { id: "team-aston-martin", name: "Aston Martin",  shortName: "AMR",       slug: "aston-martin",  color: "#358C75", accentColor: "#286B5A", code: "AMR", constructorPointsSeason:   1 },
  { id: "team-cadillac",     name: "Cadillac",      shortName: "Cadillac",  slug: "cadillac",      color: "#C40039", accentColor: "#A00030", code: "CAD", constructorPointsSeason:   0 },
];

export function findTeamById(id: string): Team | undefined {
  return teams2026.find((t) => t.id === id);
}

export function findTeamBySlug(slug: string): Team | undefined {
  return teams2026.find((t) => t.slug === slug);
}
