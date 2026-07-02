import { calculateScore } from "@/lib/domain/scoring";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { demoOfficialResults } from "@/data/demo";
import type { Prediction } from "@/types";

/** Demo prediction — good P1 + P2, P3 misplaced, pole hit, fastest miss. */
const demoPrediction: Prediction = {
  raceId: "2026-austria",
  leagueId: "league-amis",
  playerId: "profile-me",
  podium: ["drv-nor", "drv-ver", "drv-lec"],
  poleDriverId: "drv-lec",
  fastestLapDriverId: "drv-nor",
  source: "local",
  submittedAt: "2026-06-27T10:00:00.000Z",
  updatedAt: "2026-06-27T10:00:00.000Z",
  locked: true,
};

const demoResult = demoOfficialResults[0];
const demoScore = calculateScore(demoPrediction, demoResult);

export function ResultsPage() {
  return (
    <PagePlaceholder
      eyebrow="Résultats"
      title="Scoring démo — GP d'Autriche"
      description="Cette page affichera plus tard les résultats officiels, le recalcul de points pour toute la ligue, et le partage de score. Voici un exemple de score calculé par calculateScore()."
    >
      {/* Podium officiel */}
      <div className="grid gap-4 sm:grid-cols-3">
        {demoResult.podium.map((driverId, i) => {
          const labels = ["🏆 P1", "🥈 P2", "🥉 P3"];
          return (
            <div key={driverId} className="rounded-2xl border border-white/10 bg-card p-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{labels[i]}</p>
              <p className="mt-2 font-bold text-white uppercase tracking-wider">{driverId.replace("drv-", "")}</p>
            </div>
          );
        })}
      </div>

      {/* Score breakdown */}
      <div className="rounded-3xl border border-white/10 bg-card p-6">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-white">Mon score — démo</h2>
          <span className="text-2xl font-black text-racing">
            {demoScore.total} <span className="text-base font-normal text-zinc-400">/ {demoScore.max} pts</span>
          </span>
        </div>

        <ul className="space-y-2">
          {demoScore.details.map((line, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
              <span className="mt-0.5 text-zinc-500">·</span>
              {line}
            </li>
          ))}
        </ul>

        {/* Point breakdown grid */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:grid-cols-6">
          {[
            { label: "P1", pts: demoScore.p1Points },
            { label: "P2", pts: demoScore.p2Points },
            { label: "P3", pts: demoScore.p3Points },
            { label: "Podium ±", pts: demoScore.podiumMisplacedPoints },
            { label: "Pole", pts: demoScore.polePoints },
            { label: "Fastest", pts: demoScore.fastestLapPoints },
          ].map(({ label, pts }) => (
            <div key={label} className="rounded-xl bg-muted p-3 text-center">
              <p className="text-xs text-zinc-400">{label}</p>
              <p className={`mt-1 text-lg font-bold ${pts > 0 ? "text-racing" : "text-zinc-600"}`}>{pts}</p>
            </div>
          ))}
        </div>

        {demoScore.bonusPerfectPodium > 0 && (
          <div className="mt-3 rounded-xl border border-racing/30 bg-racing/10 p-3 text-center text-sm font-semibold text-white">
            🎯 Bonus podium parfait · +{demoScore.bonusPerfectPodium} pts
          </div>
        )}
      </div>
    </PagePlaceholder>
  );
}
