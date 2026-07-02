import { demoLeague, demoLeagueMembers, demoSeasonBaseline } from "@/data/demo";
import { getNextRace } from "@/lib/domain/races";
import { PagePlaceholder } from "@/components/layout/page-placeholder";
import { TrackPreview } from "@/components/races/track-preview";
import Link from "next/link";

const STATUS_LABELS: Record<string, string> = {
  done: "Terminé",
  locked: "Verrouillé",
  open: "Ouvert",
  upcoming: "À venir",
};

const STATUS_COLORS: Record<string, string> = {
  done: "text-zinc-400",
  locked: "text-amber-400",
  open: "text-green-400",
  upcoming: "text-racing-glow",
};

export function HomePage() {
  const nextRace = getNextRace();
  const myMember = demoLeagueMembers.find((m) => m.me);

  return (
    <PagePlaceholder
      eyebrow="Saison 2026"
      title="Mon Petit GP"
      description="Pronostics motorsport entre amis. Choisissez vos P1 · P2 · P3 · Pole · Meilleur tour avant le feu rouge, gagnez des points, grimpez au classement de votre ligue."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Prochain GP */}
        <article className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">Prochain Grand Prix</p>
          {nextRace ? (
            <>
              <h2 className="text-xl font-semibold text-white">{nextRace.name}</h2>
              <p className="text-sm text-zinc-300">{nextRace.circuit}</p>
              <span className={`text-sm font-semibold ${STATUS_COLORS[nextRace.status]}`}>
                {STATUS_LABELS[nextRace.status]} · Round {nextRace.round}
              </span>
              <TrackPreview race={nextRace} className="my-2 rounded-lg" />
              <Link
                href="/pronostics"
                className="mt-auto rounded-lg bg-racing px-3 py-2 text-center text-sm font-semibold text-white hover:bg-red-700 transition-colors"
              >
                ➕ Faire mon prono
              </Link>
            </>
          ) : (
            <p className="text-sm text-zinc-400">Saison 2026 terminée.</p>
          )}
        </article>

        {/* Ma ligue */}
        <article className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">Ma ligue</p>
          <h2 className="text-xl font-semibold text-white">{demoLeague.name}</h2>
          <p className="text-sm text-zinc-300">{demoLeague.members} membres · saison {demoLeague.season}</p>
          {myMember && (
            <p className="text-sm font-semibold" style={{ color: myMember.color }}>
              {myMember.points} pts · #{myMember.rank}
            </p>
          )}
          <Link
            href="/classement"
            className="mt-auto rounded-lg border border-white/10 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-white/5 transition-colors"
          >
            📊 Voir le classement
          </Link>
        </article>

        {/* Résultats démo */}
        <article className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">Résultats démo</p>
          <div className="space-y-2">
            {demoSeasonBaseline.slice(-3).map((gp) => (
              <div key={gp.id} className="flex items-center justify-between text-sm">
                <span className="text-zinc-300">{gp.short}</span>
                <span className="font-semibold text-white">{gp.pts} pts</span>
              </div>
            ))}
          </div>
          <Link
            href="/resultats"
            className="mt-auto rounded-lg border border-white/10 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-white/5 transition-colors"
          >
            📈 Voir les scores
          </Link>
        </article>
      </div>

      {/* Alpha notice */}
      <div className="mt-6 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-center text-sm text-amber-100">
        <p>🚀 <strong>Alpha locale</strong> — les comptes et Supabase arrivent au Jet 4.</p>
      </div>
    </PagePlaceholder>
  );
}
