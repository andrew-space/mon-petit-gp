import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

export function LeaguesPage() {
  return (
    <div className="space-y-5">
      <RacingShell>
        <SectionHeader
          eyebrow="Ligues"
          title="Ligues en ligne bientôt"
          description="Pour l’instant, tu peux tester le prono localement pendant les GP de juillet."
        />
      </RacingShell>

      <Card className="space-y-3">
        <SectionHeader title="Mode actuel" />
        <ul className="space-y-2 text-sm text-zinc-300">
          <li className="rounded-xl bg-white/5 px-3 py-2">Pronostics sauvegardés en local sur ton appareil</li>
          <li className="rounded-xl bg-white/5 px-3 py-2">Aucune ligue compétitive réelle en alpha</li>
          <li className="rounded-xl bg-white/5 px-3 py-2">Comptes et ligues multi-joueurs prévus avec Supabase</li>
        </ul>
      </Card>

      <Card className="space-y-3">
        <SectionHeader title="Actions utiles maintenant" />
        <div className="grid gap-2 sm:grid-cols-2">
          <Link href="/pronostics">
            <Button fullWidth>Faire mon prono</Button>
          </Link>
          <Link href="/resultats">
            <Button fullWidth variant="ghost">
              Voir mon état prono
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
