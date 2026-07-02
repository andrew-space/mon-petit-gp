import type { Team } from "@/types";

/** 11 constructors — saison 2026. Ordre = classement constructeurs après le GP d'Autriche (round 8). */
export const teams2026: Team[] = [
  { id: "team-mercedes",     name: "Mercedes",       slug: "mercedes",      color: "#27F4D2", code: "MER", constructorPointsSeason: 302 },
  { id: "team-ferrari",      name: "Ferrari",        slug: "ferrari",       color: "#E8002D", code: "FER", constructorPointsSeason: 204 },
  { id: "team-mclaren",      name: "McLaren",        slug: "mclaren",       color: "#FF8000", code: "MCL", constructorPointsSeason: 159 },
  { id: "team-red-bull",     name: "Red Bull",       slug: "red-bull",      color: "#3671C6", code: "RBR", constructorPointsSeason: 115 },
  { id: "team-alpine",       name: "Alpine",         slug: "alpine",        color: "#0093CC", code: "ALP", constructorPointsSeason:  57 },
  { id: "team-racing-bulls", name: "Racing Bulls",   slug: "racing-bulls",  color: "#6692FF", code: "RB",  constructorPointsSeason:  44 },
  { id: "team-haas",         name: "Haas",           slug: "haas",          color: "#B6BABD", code: "HAS", constructorPointsSeason:  21 },
  { id: "team-williams",     name: "Williams",       slug: "williams",      color: "#37BEDD", code: "WIL", constructorPointsSeason:  11 },
  { id: "team-audi",         name: "Audi",           slug: "audi",          color: "#A0A0A0", code: "AUD", constructorPointsSeason:   2 },
  { id: "team-aston-martin", name: "Aston Martin",   slug: "aston-martin",  color: "#358C75", code: "AMR", constructorPointsSeason:   1 },
  { id: "team-cadillac",     name: "Cadillac",       slug: "cadillac",      color: "#C40039", code: "CAD", constructorPointsSeason:   0 },
];

export function findTeamById(id: string): Team | undefined {
  return teams2026.find((t) => t.id === id);
}

export function findTeamBySlug(slug: string): Team | undefined {
  return teams2026.find((t) => t.slug === slug);
}
