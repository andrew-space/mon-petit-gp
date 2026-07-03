"use client";

import { useState } from "react";

import { demoLeague, demoLeagueMembers, demoLeagues } from "@/data/demo-leagues";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

export function LeaguesPage() {
  const [copyMessage, setCopyMessage] = useState<string | null>(null);

  async function copyLeagueCode() {
    try {
      await navigator.clipboard.writeText(demoLeague.inviteCode);
      setCopyMessage("Code copié ✅");
    } catch {
      setCopyMessage("Impossible de copier automatiquement. Code: " + demoLeague.inviteCode);
    }
  }

  return (
    <div className="space-y-5">
      <RacingShell>
        <SectionHeader
          eyebrow="Ligues"
          title="Crée ou rejoins ton paddock"
          description="Une ligue = un code, un groupe, un classement. Mode local en attendant les comptes."
          action={
            <Button variant="ghost" onClick={copyLeagueCode}>
              Copier code demo
            </Button>
          }
        />
        {copyMessage ? <p className="mt-2 text-xs text-zinc-300">{copyMessage}</p> : null}
      </RacingShell>

      <Card className="space-y-3">
        <SectionHeader title="Ligue active" description={`${demoLeague.name} · ${demoLeague.members} membres`} />
        <div className="flex flex-wrap gap-2">
          <Badge tone="danger">{demoLeague.inviteCode}</Badge>
          <Badge>{demoLeague.visibility}</Badge>
          <Badge>Saison {demoLeague.season}</Badge>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {demoLeagueMembers.map((member) => (
            <div key={member.id} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
              <p className="text-sm font-semibold text-white">{member.displayName}</p>
              <p className="text-xs text-zinc-400">
                #{member.rank} · {member.points} pts
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-3">
        <SectionHeader title="Mes autres ligues demo" />
        <div className="grid gap-2 sm:grid-cols-2">
          {demoLeagues.map((league) => (
            <div key={league.id} className="rounded-xl border border-white/10 bg-zinc-900/75 px-3 py-2">
              <p className="text-sm font-semibold text-white">{league.name}</p>
              <p className="text-xs text-zinc-400">
                {league.inviteCode} · {league.members} membres
              </p>
            </div>
          ))}
        </div>
        <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
          Comptes bientôt : création/join en ligne arrivera avec Supabase.
        </p>
      </Card>
    </div>
  );
}
