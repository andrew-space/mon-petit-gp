import { demoLeagues } from "@/data/demo";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export function LeaguesPage() {
  const activeLeague = demoLeagues.find((l) => l.active);

  return (
    <PagePlaceholder
      eyebrow="Ligues"
      title="Vos ligues privées entre amis."
      description="Créez une ligue, partagez le code d'invitation, et comparez vos pronostics à chaque Grand Prix. Le classement se met à jour automatiquement après publication des résultats officiels."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {demoLeagues.map((league) => (
          <article
            key={league.id}
            className={`flex flex-col gap-3 rounded-3xl border p-5 ${
              league.active
                ? "border-racing/40 bg-racing/10"
                : "border-white/10 bg-card"
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: league.color }}
              />
              <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${league.active ? "text-racing-glow" : "text-zinc-400"}`}>
                {league.active ? "Active" : "Inactive"}
              </span>
            </div>
            <h2 className="text-lg font-semibold text-white">{league.name}</h2>
            <p className="text-sm text-zinc-300">{league.members} membres · Saison {league.season}</p>
            <p className="rounded-xl bg-white/5 px-3 py-2 font-mono text-sm text-zinc-200">
              {league.inviteCode}
            </p>
          </article>
        ))}

        <article className="flex flex-col gap-3 rounded-3xl border border-dashed border-racing/30 bg-racing/5 p-5">
          <h2 className="text-lg font-semibold text-white">+ Nouvelle ligue</h2>
          <p className="text-sm text-zinc-300">
            Créez une ligue, invitez vos amis par code, et c'est parti pour la saison.
          </p>
          <p className="text-xs text-zinc-500">Fonctionnalité disponible au Jet 4 (Supabase Auth).</p>
        </article>
      </div>

      {activeLeague && (
        <div className="rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-sm font-semibold text-zinc-300">Ligue active : {activeLeague.name}</p>
          <p className="mt-2 text-sm text-zinc-400">
            Prochain GP verrouillé → pronos en cours → calcul des points à la publication des résultats officiels.
          </p>
        </div>
      )}
    </PagePlaceholder>
  );
}
