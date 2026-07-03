import Link from "next/link";

import { demoLeague, demoLeagueMembers } from "@/data/demo-leagues";
import { getNextRace } from "@/lib/domain/races";
import { RaceCard } from "@/components/races/race-card";
import { RaceSpotlight } from "@/components/races/race-spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

const statusText: Record<string, string> = {
  done: "Course passée",
  locked: "Pronos verrouillés",
  open: "Pronos ouverts",
  upcoming: "Démo locale",
};

export function HomePage() {
  const nextRace = getNextRace();
  const me = demoLeagueMembers.find((member) => member.me);

  return (
    <div className="space-y-5">
      <RacingShell className="space-y-4">
        <SectionHeader
          eyebrow="Mon Petit GP"
          title="Ton GP. Tes pronos."
          description="5 choix avant le départ, score calculé après l’arrivée, puis duel entre amis au classement."
        />
        <div className="grid gap-2 sm:grid-cols-3">
          <Link href="/pronostics">
            <Button fullWidth size="lg">
              Faire mon prono
            </Button>
          </Link>
          <Link href="/resultats">
            <Button variant="ghost" fullWidth size="lg">
              Voir les résultats demo
            </Button>
          </Link>
          <Link href="/classement">
            <Button variant="chip" fullWidth size="lg">
              Classement
            </Button>
          </Link>
        </div>
      </RacingShell>

      {nextRace ? (
        <RaceSpotlight race={nextRace} statusText={statusText[nextRace.status] ?? "Démo locale"} />
      ) : null}

      <div className="grid gap-4 lg:grid-cols-3">
        {nextRace ? <RaceCard race={nextRace} /> : null}

        <Card className="space-y-3">
          <SectionHeader title="Ligue active" description={`${demoLeague.members} membres · code ${demoLeague.inviteCode}`} />
          {me ? (
            <div className="rounded-2xl border border-racing/30 bg-racing/10 p-3">
              <p className="text-xs uppercase tracking-[0.15em] text-racing-glow">Toi</p>
              <p className="mt-1 text-lg font-bold text-white">
                #{me.rank} · {me.points} pts
              </p>
            </div>
          ) : null}
          <Link href="/ligues">
            <Button variant="ghost" fullWidth>
              Voir les ligues
            </Button>
          </Link>
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="Comment jouer" />
          <div className="grid gap-2 text-sm">
            <Step label="01" text="Choisis P1, P2, P3, Pole, meilleur tour." />
            <Step label="02" text="Sauvegarde ton prono avant la deadline." />
            <Step label="03" text="Compare ton score avec ta ligue." />
          </div>
          <Badge tone="warning">Alpha locale — comptes et ligues en ligne bientôt</Badge>
        </Card>
      </div>
    </div>
  );
}

interface StepProps {
  label: string;
  text: string;
}

function Step({ label, text }: StepProps) {
  return (
    <div className="grid grid-cols-[36px_1fr] items-start gap-2 rounded-2xl bg-white/5 p-2.5">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-zinc-950 text-xs font-bold text-white">
        {label}
      </span>
      <p className="text-zinc-200">{text}</p>
    </div>
  );
}
