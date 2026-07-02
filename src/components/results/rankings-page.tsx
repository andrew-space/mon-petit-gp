import { demoLeague, demoLeagueMembers, demoSeasonBaseline } from "@/data/demo";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export function RankingsPage() {
  const totalSeasonPts = demoSeasonBaseline.reduce((sum, gp) => sum + gp.pts, 0);

  return (
    <PagePlaceholder
      eyebrow="Classement"
      title={demoLeague.name}
      description={`Classement saison 2026 · ${demoLeague.members} membres · Code d'invitation : ${demoLeague.inviteCode}`}
    >
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Classement ligue */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-card">
          <div className="border-b border-white/10 px-5 py-4">
            <p className="text-sm font-semibold text-zinc-300">Classement général</p>
          </div>
          <table className="min-w-full divide-y divide-white/5">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-zinc-500">
                <th className="px-5 py-3">Rang</th>
                <th className="px-5 py-3">Joueur</th>
                <th className="px-5 py-3 text-right">Pts</th>
                <th className="hidden px-5 py-3 sm:table-cell">Hits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {demoLeagueMembers.map((member) => (
                <tr
                  key={member.id}
                  className={member.me ? "bg-racing/10 text-sm font-semibold" : "text-sm"}
                >
                  <td className="px-5 py-3 text-zinc-400">#{member.rank}</td>
                  <td className="px-5 py-3">
                    <span className="flex items-center gap-2">
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white"
                        style={{ backgroundColor: member.color }}
                      >
                        {member.initials}
                      </span>
                      <span className={member.me ? "text-white" : "text-zinc-200"}>{member.displayName}</span>
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right font-semibold text-white">{member.points}</td>
                  <td className="hidden px-5 py-3 sm:table-cell text-zinc-400 text-xs">
                    {member.hits.join(" · ") || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Saison démo */}
        <div className="rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-sm font-semibold text-zinc-300">Ma saison · {totalSeasonPts} pts totaux</p>
          <div className="mt-4 space-y-2">
            {demoSeasonBaseline.map((gp) => (
              <div key={gp.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-2 text-sm">
                <div>
                  <span className="font-medium text-zinc-200">{gp.short}</span>
                  <span className="ml-2 text-xs text-zinc-500">{gp.note}</span>
                </div>
                <span className="font-semibold text-white">{gp.pts} pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PagePlaceholder>
  );
}
