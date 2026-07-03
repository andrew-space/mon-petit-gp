"use client";

import { useEffect, useState } from "react";

import { demoLeague, demoLeagueMembers, demoSeasonBaseline } from "@/data/demo-leagues";
import { getNextRace } from "@/lib/domain/races";
import { readPredictionDraft } from "@/lib/storage/local-draft";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

export function RankingsPage() {
  const nextRace = getNextRace();
  const [hasLocalPrediction, setHasLocalPrediction] = useState(false);
  const seasonPoints = demoSeasonBaseline.reduce((sum, race) => sum + race.pts, 0);

  useEffect(() => {
    if (!nextRace) return;
    setHasLocalPrediction(Boolean(readPredictionDraft(nextRace.id)));
  }, [nextRace]);

  return (
    <div className="space-y-5">
      <RacingShell>
        <SectionHeader
          eyebrow="Classement"
          title={demoLeague.name}
          description={`Saison ${demoLeague.season} · ${demoLeague.members} membres · Code ${demoLeague.inviteCode}`}
        />
      </RacingShell>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-3">
          <SectionHeader title="Classement ligue" />
          <div className="space-y-2">
            {demoLeagueMembers.map((member) => (
              <div
                key={member.id}
                className={`flex items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 ${
                  member.me ? "border-racing/40 bg-racing/10" : "border-white/10 bg-white/5"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      #{member.rank} · {member.displayName}
                    </p>
                    <p className="truncate text-xs text-zinc-400">{member.hits.join(" · ") || "Aucun hit"}</p>
                  </div>
                </div>
                <span className="text-sm font-black text-white">{member.points} pts</span>
              </div>
            ))}
            {hasLocalPrediction ? (
              <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
                Ton dernier prono local est pris en compte dans l’affichage démo.
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="Classement GP démo" />
          {demoSeasonBaseline.map((race) => (
            <div key={race.id} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-sm">
              <div>
                <p className="font-semibold text-zinc-100">{race.short}</p>
                <p className="text-xs text-zinc-400">{race.note}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-white">{race.pts} pts</p>
                <p className="text-xs text-zinc-500">rank {race.rank}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-900/70 px-3 py-2">
            <span className="text-sm text-zinc-300">Saison totale</span>
            <Badge>{seasonPoints} pts</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
