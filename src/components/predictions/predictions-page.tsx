import { drivers } from "@/lib/domain/drivers";
import { getUpcomingRace } from "@/lib/domain/races";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export function PredictionsPage() {
  const nextRace = getUpcomingRace();

  return (
    <PagePlaceholder
      eyebrow="Pronostics"
      title="Choisissez vos picks avant le feu rouge."
      description="Sélectionnez vos pilotes pour P1 · P2 · P3 · Pole Position · Meilleur Tour. Vos pronos se verrouillent automatiquement à l'heure de la deadline. Maximum 23 points par Grand Prix."
    >
      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <section className="rounded-3xl border border-white/10 bg-card p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-400">Course ciblée</p>
          <h2 className="mt-2 text-xl font-semibold text-white">
            {nextRace ? nextRace.name : "Saison 2026 terminée"}
          </h2>
          {nextRace && (
            <p className="mb-4 mt-1 text-sm text-zinc-400">{nextRace.circuit} · Round {nextRace.round}</p>
          )}

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {drivers.map((driver) => (
              <div
                key={driver.id}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-muted p-3"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: driver.teamColor }}
                >
                  {driver.num}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{driver.lastName}</p>
                  <p className="truncate text-xs text-zinc-400">{driver.teamName}</p>
                </div>
                <span className="ml-auto text-xs font-bold text-zinc-500">{driver.code}</span>
              </div>
            ))}
          </div>
        </section>

        <aside className="rounded-3xl border border-white/10 bg-card p-5">
          <h3 className="text-base font-semibold text-white">Picks disponibles</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2 text-zinc-200"><span>🏆</span> P1 · Vainqueur — 10 pts</li>
            <li className="flex items-center gap-2 text-zinc-200"><span>🥈</span> P2 · 2e place — 8 pts</li>
            <li className="flex items-center gap-2 text-zinc-200"><span>🥉</span> P3 · 3e place — 6 pts</li>
            <li className="flex items-center gap-2 text-zinc-200"><span>⚡</span> Pole position — 5 pts</li>
            <li className="flex items-center gap-2 text-zinc-200"><span>💜</span> Meilleur tour — 5 pts</li>
            <li className="mt-3 text-zinc-400 text-xs">Pilote sur le podium, mauvaise place : +3 pts</li>
            <li className="text-zinc-400 text-xs">🎯 Bonus podium parfait dans l'ordre : +10 pts</li>
          </ul>
          <div className="mt-6 rounded-2xl border border-racing/30 bg-racing/10 p-4 text-sm text-zinc-200">
            <p className="font-semibold text-white">Maximum : 44 pts</p>
            <p className="mt-1 text-xs text-zinc-400">
              Picker pilotes, verrouillage avant course et sauvegarde Supabase à brancher au Jet 3.
            </p>
          </div>
        </aside>
      </div>
    </PagePlaceholder>
  );
}
