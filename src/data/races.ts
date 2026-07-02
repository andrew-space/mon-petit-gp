import type { Race, RaceStatus } from "@/types";

function computeStatus(raceAt: string, deadlineAt: string, now: Date): RaceStatus {
  const raceTime = new Date(raceAt);
  const deadline = new Date(deadlineAt);
  if (now > raceTime) return "done";
  if (now >= deadline) return "locked";
  const oneWeekBefore = new Date(deadline.getTime() - 7 * 24 * 60 * 60 * 1000);
  return now >= oneWeekBefore ? "open" : "upcoming";
}

type RaceInput = Omit<Race, "status">;

function r(data: RaceInput): Race {
  return { ...data, status: computeStatus(data.raceAt, data.deadlineAt, new Date()) };
}

/**
 * Calendrier saison 2026 — 22 Grand Prix.
 * Circuit SVG : julesr0y/f1-circuits-svg (CC-BY-4.0) — tracé seul, sans logos ni annotations officielles.
 */
export const races2026: Race[] = [
  r({
    id: "2026-australia", season: 2026, round: 1, slug: "australie-2026", short: "Australie",
    name: "Grand Prix d'Australie", circuit: "Albert Park", countryCode: "AU",
    raceAt: "2026-03-08T05:00:00+01:00", deadlineAt: "2026-03-07T16:00:00+01:00",
    laps: 58, length: "5,278 km", vibe: "street park · freinage · safety car",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/melbourne-2.svg",
    trackFallback: "M34 86 C48 48 86 30 120 42 C152 54 170 86 151 111 C132 135 90 139 58 120 C38 108 24 105 34 86",
  }),
  r({
    id: "2026-china", season: 2026, round: 2, slug: "chine-2026", short: "Chine",
    name: "Grand Prix de Chine", circuit: "Shanghai International Circuit", countryCode: "CN",
    raceAt: "2026-03-15T08:00:00+01:00", deadlineAt: "2026-03-14T16:00:00+01:00",
    laps: 56, length: "5,451 km", vibe: "longue ligne droite · pneus · appuis",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/shanghai-1.svg",
    trackFallback: "M26 78 C26 38 65 23 95 42 C119 57 109 88 82 87 C54 87 50 124 87 126 C128 129 167 98 170 63 C173 34 138 25 119 52",
  }),
  r({
    id: "2026-japan", season: 2026, round: 3, slug: "japon-2026", short: "Japon",
    name: "Grand Prix du Japon", circuit: "Suzuka", countryCode: "JP",
    raceAt: "2026-03-29T07:00:00+02:00", deadlineAt: "2026-03-28T16:00:00+01:00",
    laps: 53, length: "5,807 km", vibe: "figure-eight · technique · engagement",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/suzuka-2.svg",
    trackFallback: "M25 88 C48 44 91 36 118 64 C137 83 121 108 91 98 C56 86 38 119 74 130 C117 143 175 116 169 78 C164 45 132 42 112 65",
  }),
  r({
    id: "2026-miami", season: 2026, round: 4, slug: "miami-2026", short: "Miami",
    name: "Grand Prix de Miami", circuit: "Miami International Autodrome", countryCode: "US",
    raceAt: "2026-05-03T22:00:00+02:00", deadlineAt: "2026-05-02T16:00:00+02:00",
    laps: 57, length: "5,412 km", vibe: "street · chaud · traction",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/miami-1.svg",
    trackFallback: "M24 106 C32 69 62 52 94 61 C125 70 147 45 169 66 C188 84 174 119 137 116 C112 114 104 138 70 131 C39 125 17 124 24 106",
  }),
  r({
    id: "2026-canada", season: 2026, round: 5, slug: "canada-2026", short: "Canada",
    name: "Grand Prix du Canada", circuit: "Circuit Gilles-Villeneuve", countryCode: "CA",
    raceAt: "2026-05-24T20:00:00+02:00", deadlineAt: "2026-05-23T16:00:00+02:00",
    laps: 70, length: "4,361 km", vibe: "freinages · murs · météo",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/montreal-6.svg",
    trackFallback: "M20 89 C48 49 90 33 125 47 C154 59 184 87 166 110 C145 135 108 103 77 125 C52 142 13 122 20 89",
  }),
  r({
    id: "2026-monaco", season: 2026, round: 6, slug: "monaco-2026", short: "Monaco",
    name: "Grand Prix de Monaco", circuit: "Circuit de Monaco", countryCode: "MC",
    raceAt: "2026-06-07T15:00:00+02:00", deadlineAt: "2026-06-06T16:00:00+02:00",
    laps: 78, length: "3,337 km", vibe: "qualif reine · murs · zéro marge",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/monaco-6.svg",
    trackFallback: "M33 98 C40 58 74 38 108 48 C143 59 155 85 137 104 C119 123 88 96 65 127 C43 157 22 129 33 98",
  }),
  r({
    id: "2026-barcelona", season: 2026, round: 7, slug: "barcelone-2026", short: "Barcelone",
    name: "Grand Prix de Barcelone-Catalunya", circuit: "Circuit de Barcelona-Catalunya", countryCode: "ES",
    raceAt: "2026-06-14T15:00:00+02:00", deadlineAt: "2026-06-13T16:00:00+02:00",
    laps: 66, length: "4,657 km", vibe: "référence aéro · pneus · rythme",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/catalunya-6.svg",
    trackFallback: "M25 82 C35 43 77 33 109 49 C136 62 155 51 174 75 C194 101 157 128 120 113 C83 98 70 139 41 123 C21 112 14 96 25 82",
  }),
  r({
    id: "2026-austria", season: 2026, round: 8, slug: "autriche-2026", short: "Autriche",
    name: "Grand Prix d'Autriche", circuit: "Red Bull Ring", countryCode: "AT",
    raceAt: "2026-06-28T15:00:00+02:00", deadlineAt: "2026-06-27T16:00:00+02:00",
    laps: 71, length: "4,326 km", vibe: "court · vallonné · dépassements",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/spielberg-3.svg",
    trackFallback: "M18 50 C30 20 62 15 88 30 C112 46 135 35 154 55 C173 75 165 103 132 108 C98 114 88 142 56 132 C28 122 17 90 18 50",
  }),
  r({
    id: "2026-great-britain", season: 2026, round: 9, slug: "grande-bretagne-2026", short: "Grande-Bretagne",
    name: "Grand Prix de Grande-Bretagne", circuit: "Silverstone", countryCode: "GB",
    raceAt: "2026-07-05T16:00:00+02:00", deadlineAt: "2026-07-04T16:00:00+02:00",
    laps: 52, length: "5,891 km", vibe: "rapide · mythique · météo",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/silverstone-7.svg",
    trackFallback: "M22 44 C52 20 90 26 112 48 C135 72 177 54 178 88 C179 112 145 118 130 101 C110 78 88 118 58 113 C31 108 10 78 22 44",
  }),
  r({
    id: "2026-belgium", season: 2026, round: 10, slug: "belgique-2026", short: "Belgique",
    name: "Grand Prix de Belgique", circuit: "Spa-Francorchamps", countryCode: "BE",
    raceAt: "2026-07-19T15:00:00+02:00", deadlineAt: "2026-07-18T16:00:00+02:00",
    laps: 44, length: "7,004 km", vibe: "long · pluie possible · chaos",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/spa-francorchamps-4.svg",
    trackFallback: "M20 105 C45 60 63 30 94 25 C127 21 146 55 133 82 C120 108 156 116 177 93 C166 134 112 151 78 130 C50 111 35 139 20 105",
  }),
  r({
    id: "2026-hungary", season: 2026, round: 11, slug: "hongrie-2026", short: "Hongrie",
    name: "Grand Prix de Hongrie", circuit: "Hungaroring", countryCode: "HU",
    raceAt: "2026-07-26T15:00:00+02:00", deadlineAt: "2026-07-25T16:00:00+02:00",
    laps: 70, length: "4,381 km", vibe: "sinueux · qualif clé",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/hungaroring-3.svg",
    trackFallback: "M21 63 C32 33 70 24 95 47 C114 65 91 84 116 102 C143 121 179 96 170 63 C158 22 120 25 122 55 C124 87 76 113 45 102 C24 95 15 80 21 63",
  }),
  r({
    id: "2026-netherlands", season: 2026, round: 12, slug: "pays-bas-2026", short: "Pays-Bas",
    name: "Grand Prix des Pays-Bas", circuit: "Zandvoort", countryCode: "NL",
    raceAt: "2026-08-23T15:00:00+02:00", deadlineAt: "2026-08-22T16:00:00+02:00",
    laps: 72, length: "4,259 km", vibe: "banking · sable · qualif",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/zandvoort-3.svg",
    trackFallback: "M33 96 C28 57 54 29 91 35 C120 40 122 69 101 78 C77 89 92 125 130 118 C162 112 184 84 166 58 C144 24 101 24 78 49",
  }),
  r({
    id: "2026-italy", season: 2026, round: 13, slug: "italie-2026", short: "Italie",
    name: "Grand Prix d'Italie", circuit: "Monza", countryCode: "IT",
    raceAt: "2026-09-06T15:00:00+02:00", deadlineAt: "2026-09-05T16:00:00+02:00",
    laps: 53, length: "5,793 km", vibe: "vitesse pure · aspiration · Tifosi",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/monza-4.svg",
    trackFallback: "M24 83 C42 35 100 27 133 52 C163 75 178 112 143 130 C113 145 68 124 81 92 C94 58 42 127 24 83",
  }),
  r({
    id: "2026-spain-madrid", season: 2026, round: 14, slug: "espagne-madrid-2026", short: "Espagne",
    name: "Grand Prix d'Espagne", circuit: "Madring", countryCode: "ES",
    raceAt: "2026-09-13T15:00:00+02:00", deadlineAt: "2026-09-12T16:00:00+02:00",
    laps: "—", length: "5,474 km", vibe: "nouveau tracé · street/hybride · inconnues",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/madring-1.svg",
    trackFallback: "M25 102 C34 54 69 35 104 48 C135 59 158 40 174 70 C192 103 149 126 118 112 C86 98 70 141 40 127 C20 118 17 111 25 102",
  }),
  r({
    id: "2026-azerbaijan", season: 2026, round: 15, slug: "azerbaidjan-2026", short: "Azerbaïdjan",
    name: "Grand Prix d'Azerbaïdjan", circuit: "Baku City Circuit", countryCode: "AZ",
    raceAt: "2026-09-26T13:00:00+02:00", deadlineAt: "2026-09-25T16:00:00+02:00",
    laps: 51, length: "6,003 km", vibe: "murs · ligne droite · chaos",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/baku-1.svg",
    trackFallback: "M20 118 L50 118 C70 118 72 82 93 82 L150 82 C179 82 181 42 152 43 L92 45 C61 48 57 21 33 38 C10 55 21 83 20 118",
  }),
  r({
    id: "2026-singapore", season: 2026, round: 16, slug: "singapour-2026", short: "Singapour",
    name: "Grand Prix de Singapour", circuit: "Marina Bay", countryCode: "SG",
    raceAt: "2026-10-11T14:00:00+02:00", deadlineAt: "2026-10-10T16:00:00+02:00",
    laps: 62, length: "4,940 km", vibe: "nuit · murs · physique",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/marina-bay-4.svg",
    trackFallback: "M24 111 C36 57 76 43 105 61 L152 45 C176 37 189 72 169 93 C145 119 109 98 89 124 C64 156 14 149 24 111",
  }),
  r({
    id: "2026-united-states", season: 2026, round: 17, slug: "etats-unis-2026", short: "États-Unis",
    name: "Grand Prix des États-Unis", circuit: "Circuit of the Americas", countryCode: "US",
    raceAt: "2026-10-25T21:00:00+01:00", deadlineAt: "2026-10-24T16:00:00+02:00",
    laps: 56, length: "5,513 km", vibe: "relief · S rapides · dépassements",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/austin-1.svg",
    trackFallback: "M19 82 C50 47 91 37 120 52 C147 66 166 50 180 76 C197 111 151 134 119 112 C91 93 76 132 47 126 C23 121 5 102 19 82",
  }),
  r({
    id: "2026-mexico", season: 2026, round: 18, slug: "mexique-2026", short: "Mexique",
    name: "Grand Prix de Mexico", circuit: "Autódromo Hermanos Rodríguez", countryCode: "MX",
    raceAt: "2026-11-01T21:00:00+01:00", deadlineAt: "2026-10-31T16:00:00+01:00",
    laps: 71, length: "4,304 km", vibe: "altitude · refroidissement · stade",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/mexico-city-3.svg",
    trackFallback: "M22 100 C44 58 73 43 111 57 C148 70 178 91 165 118 C152 145 111 124 82 132 C53 140 9 130 22 100",
  }),
  r({
    id: "2026-brazil", season: 2026, round: 19, slug: "bresil-2026", short: "Brésil",
    name: "Grand Prix de São Paulo", circuit: "Interlagos", countryCode: "BR",
    raceAt: "2026-11-08T18:00:00+01:00", deadlineAt: "2026-11-07T16:00:00+01:00",
    laps: 71, length: "4,309 km", vibe: "relief · météo · dépassements",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/interlagos-2.svg",
    trackFallback: "M34 113 C24 82 50 43 89 43 C128 43 160 69 164 102 C168 134 128 146 99 124 C70 102 48 142 34 113",
  }),
  r({
    id: "2026-las-vegas", season: 2026, round: 20, slug: "las-vegas-2026", short: "Las Vegas",
    name: "Grand Prix de Las Vegas", circuit: "Las Vegas Street Circuit", countryCode: "US",
    raceAt: "2026-11-21T07:00:00+01:00", deadlineAt: "2026-11-20T16:00:00+01:00",
    laps: 50, length: "6,201 km", vibe: "nuit · ligne droite · grip froid",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/las-vegas-1.svg",
    trackFallback: "M18 104 L154 104 C181 104 184 72 156 71 L78 71 C50 71 54 40 84 41 L174 42",
  }),
  r({
    id: "2026-qatar", season: 2026, round: 21, slug: "qatar-2026", short: "Qatar",
    name: "Grand Prix du Qatar", circuit: "Lusail", countryCode: "QA",
    raceAt: "2026-11-29T17:00:00+01:00", deadlineAt: "2026-11-28T16:00:00+01:00",
    laps: 57, length: "5,419 km", vibe: "rapide · pneus · chaleur",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/lusail-1.svg",
    trackFallback: "M26 78 C31 38 65 24 101 35 C140 47 176 79 167 113 C158 149 102 138 76 119 C49 100 19 116 26 78",
  }),
  r({
    id: "2026-abu-dhabi", season: 2026, round: 22, slug: "abu-dhabi-2026", short: "Abu Dhabi",
    name: "Grand Prix d'Abu Dhabi", circuit: "Yas Marina", countryCode: "AE",
    raceAt: "2026-12-06T14:00:00+01:00", deadlineAt: "2026-12-05T16:00:00+01:00",
    laps: 58, length: "5,281 km", vibe: "finale · crépuscule · stratégie",
    trackSvgUrl: "https://raw.githubusercontent.com/julesr0y/f1-circuits-svg/main/circuits/minimal/white/yas-marina-2.svg",
    trackFallback: "M22 101 C38 65 78 45 115 55 C145 63 178 88 166 117 C153 147 108 137 83 118 C60 100 32 137 22 101",
  }),
];
