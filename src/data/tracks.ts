import type { Race } from "@/types";

export interface TrackAsset {
  key: string;
  label: string;
  viewBox: string;
  path: string;
}

const TRACKS: Record<string, TrackAsset> = {
  australia: {
    key: "australia",
    label: "Albert Park",
    viewBox: "0 0 200 180",
    path: "M34 86 C48 48 86 30 120 42 C152 54 170 86 151 111 C132 135 90 139 58 120 C38 108 24 105 34 86",
  },
  china: {
    key: "china",
    label: "Shanghai",
    viewBox: "0 0 200 180",
    path: "M26 78 C26 38 65 23 95 42 C119 57 109 88 82 87 C54 87 50 124 87 126 C128 129 167 98 170 63 C173 34 138 25 119 52",
  },
  japan: {
    key: "japan",
    label: "Suzuka",
    viewBox: "0 0 200 180",
    path: "M25 88 C48 44 91 36 118 64 C137 83 121 108 91 98 C56 86 38 119 74 130 C117 143 175 116 169 78 C164 45 132 42 112 65",
  },
  miami: {
    key: "miami",
    label: "Miami",
    viewBox: "0 0 210 180",
    path: "M24 106 C32 69 62 52 94 61 C125 70 147 45 169 66 C188 84 174 119 137 116 C112 114 104 138 70 131 C39 125 17 124 24 106",
  },
  canada: {
    key: "canada",
    label: "Montreal",
    viewBox: "0 0 220 180",
    path: "M27 89 C31 60 56 52 84 54 C111 56 117 34 149 35 C179 36 188 66 173 88 C160 106 132 94 121 115 C110 136 72 142 48 127 C31 117 24 105 27 89",
  },
  monaco: {
    key: "monaco",
    label: "Monaco",
    viewBox: "0 0 210 180",
    path: "M53 58 C87 31 132 38 149 66 C164 91 140 103 126 112 C111 122 108 144 88 144 C67 144 48 127 49 106 C50 86 40 68 53 58",
  },
  barcelona: {
    key: "barcelona",
    label: "Barcelona",
    viewBox: "0 0 210 180",
    path: "M34 96 C35 66 56 48 86 48 C119 48 152 57 165 83 C177 106 160 126 128 130 C92 135 70 145 50 131 C40 124 34 112 34 96",
  },
  austria: {
    key: "austria",
    label: "Red Bull Ring",
    viewBox: "0 0 210 180",
    path: "M44 117 C42 87 54 64 84 56 C120 47 153 57 162 86 C171 111 154 130 126 132 C99 133 71 143 54 131 C48 127 45 123 44 117",
  },
};

export function getRaceTrackAsset(race: Race): TrackAsset | undefined {
  const raceIdKey = race.id.split("-").slice(1).join("-");
  return TRACKS[raceIdKey] ?? TRACKS[race.short.toLowerCase()] ?? undefined;
}
