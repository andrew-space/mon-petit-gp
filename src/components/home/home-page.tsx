import { demoLeague, demoLeagueMembers, demoSeasonBaseline } from "@/data/demo";
import { getUpcomingRace } from "@/lib/domain/races";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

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
  const nextRace = getUpcomingRace();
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
        </article>

        {/* Ma saison */}
        <article className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">Saison démo</p>
          <div className="space-y-2">
            {demoSeasonBaseline.slice(-4).map((gp) => (
              <div key={gp.id} className="flex items-center justify-between text-sm">
                <span className="text-zinc-300">{gp.short}</span>
                <span className="font-semibold text-white">{gp.pts} pts · #{gp.rank}</span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </PagePlaceholder>
  );
}
