import type { Driver } from "@/types";

/**
 * Grille 2026 — 22 pilotes, ordre classement constructeurs puis points pilote au sein de chaque équipe.
 * Source : DRIVERS + DRIVER_STANDINGS_POINTS_2026 du prototype legacy V56.
 */
export const drivers2026: Driver[] = [
  // Mercedes (302 pts constructeurs)
  { id: "drv-ant", num: 12, code: "ANT", firstName: "Kimi",      lastName: "Antonelli",  displayName: "Kimi Antonelli",   teamId: "team-mercedes",     teamName: "Mercedes",     teamColor: "#27F4D2", active: true, driverPointsSeason: 171 },
  { id: "drv-rus", num: 63, code: "RUS", firstName: "George",    lastName: "Russell",    displayName: "George Russell",   teamId: "team-mercedes",     teamName: "Mercedes",     teamColor: "#27F4D2", active: true, driverPointsSeason: 131 },

  // Ferrari (204 pts)
  { id: "drv-ham", num: 44, code: "HAM", firstName: "Lewis",     lastName: "Hamilton",   displayName: "Lewis Hamilton",   teamId: "team-ferrari",      teamName: "Ferrari",      teamColor: "#E8002D", active: true, driverPointsSeason: 125 },
  { id: "drv-lec", num: 16, code: "LEC", firstName: "Charles",   lastName: "Leclerc",    displayName: "Charles Leclerc",  teamId: "team-ferrari",      teamName: "Ferrari",      teamColor: "#E8002D", active: true, driverPointsSeason:  79 },

  // McLaren (159 pts)
  { id: "drv-pia", num: 81, code: "PIA", firstName: "Oscar",     lastName: "Piastri",    displayName: "Oscar Piastri",    teamId: "team-mclaren",      teamName: "McLaren",      teamColor: "#FF8000", active: true, driverPointsSeason:  80 },
  { id: "drv-nor", num:  1, code: "NOR", firstName: "Lando",     lastName: "Norris",     displayName: "Lando Norris",     teamId: "team-mclaren",      teamName: "McLaren",      teamColor: "#FF8000", active: true, driverPointsSeason:  79 },

  // Red Bull (115 pts)
  { id: "drv-ver", num:  3, code: "VER", firstName: "Max",       lastName: "Verstappen", displayName: "Max Verstappen",   teamId: "team-red-bull",     teamName: "Red Bull",     teamColor: "#3671C6", active: true, driverPointsSeason:  73 },
  { id: "drv-had", num:  6, code: "HAD", firstName: "Isack",     lastName: "Hadjar",     displayName: "Isack Hadjar",     teamId: "team-red-bull",     teamName: "Red Bull",     teamColor: "#3671C6", active: true, driverPointsSeason:  42 },

  // Alpine (57 pts)
  { id: "drv-gas", num: 10, code: "GAS", firstName: "Pierre",    lastName: "Gasly",      displayName: "Pierre Gasly",     teamId: "team-alpine",       teamName: "Alpine",       teamColor: "#0093CC", active: true, driverPointsSeason:  41 },
  { id: "drv-col", num: 43, code: "COL", firstName: "Franco",    lastName: "Colapinto",  displayName: "Franco Colapinto", teamId: "team-alpine",       teamName: "Alpine",       teamColor: "#0093CC", active: true, driverPointsSeason:  16 },

  // Racing Bulls (44 pts)
  { id: "drv-law", num: 30, code: "LAW", firstName: "Liam",      lastName: "Lawson",     displayName: "Liam Lawson",      teamId: "team-racing-bulls", teamName: "Racing Bulls", teamColor: "#6692FF", active: true, driverPointsSeason:  30 },
  { id: "drv-lin", num: 41, code: "LIN", firstName: "Arvid",     lastName: "Lindblad",   displayName: "Arvid Lindblad",   teamId: "team-racing-bulls", teamName: "Racing Bulls", teamColor: "#6692FF", active: true, driverPointsSeason:  14 },

  // Haas (21 pts)
  { id: "drv-bea", num: 87, code: "BEA", firstName: "Oliver",    lastName: "Bearman",    displayName: "Oliver Bearman",   teamId: "team-haas",         teamName: "Haas",         teamColor: "#B6BABD", active: true, driverPointsSeason:  18 },
  { id: "drv-oco", num: 31, code: "OCO", firstName: "Esteban",   lastName: "Ocon",       displayName: "Esteban Ocon",     teamId: "team-haas",         teamName: "Haas",         teamColor: "#B6BABD", active: true, driverPointsSeason:   3 },

  // Williams (11 pts)
  { id: "drv-sai", num: 55, code: "SAI", firstName: "Carlos",    lastName: "Sainz",      displayName: "Carlos Sainz",     teamId: "team-williams",     teamName: "Williams",     teamColor: "#37BEDD", active: true, driverPointsSeason:   6 },
  { id: "drv-alb", num: 23, code: "ALB", firstName: "Alexander", lastName: "Albon",      displayName: "Alexander Albon",  teamId: "team-williams",     teamName: "Williams",     teamColor: "#37BEDD", active: true, driverPointsSeason:   5 },

  // Audi (2 pts)
  { id: "drv-bor", num:  5, code: "BOR", firstName: "Gabriel",   lastName: "Bortoleto",  displayName: "Gabriel Bortoleto",teamId: "team-audi",         teamName: "Audi",         teamColor: "#A0A0A0", active: true, driverPointsSeason:   2 },
  { id: "drv-hul", num: 27, code: "HUL", firstName: "Nico",      lastName: "Hülkenberg", displayName: "Nico Hülkenberg",  teamId: "team-audi",         teamName: "Audi",         teamColor: "#A0A0A0", active: true, driverPointsSeason:   0 },

  // Aston Martin (1 pt)
  { id: "drv-alo", num: 14, code: "ALO", firstName: "Fernando",  lastName: "Alonso",     displayName: "Fernando Alonso",  teamId: "team-aston-martin", teamName: "Aston Martin", teamColor: "#358C75", active: true, driverPointsSeason:   1 },
  { id: "drv-str", num: 18, code: "STR", firstName: "Lance",     lastName: "Stroll",     displayName: "Lance Stroll",     teamId: "team-aston-martin", teamName: "Aston Martin", teamColor: "#358C75", active: true, driverPointsSeason:   0 },

  // Cadillac (0 pts)
  { id: "drv-bot", num: 77, code: "BOT", firstName: "Valtteri",  lastName: "Bottas",     displayName: "Valtteri Bottas",  teamId: "team-cadillac",     teamName: "Cadillac",     teamColor: "#C40039", active: true, driverPointsSeason:   0 },
  { id: "drv-per", num: 11, code: "PER", firstName: "Sergio",    lastName: "Pérez",      displayName: "Sergio Pérez",     teamId: "team-cadillac",     teamName: "Cadillac",     teamColor: "#C40039", active: true, driverPointsSeason:   0 },
];
