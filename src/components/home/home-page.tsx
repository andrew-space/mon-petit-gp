"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { getNextRace, getRaceStatus } from "@/lib/domain/races";
import { readPredictionDraft } from "@/lib/storage/local-draft";
import { RaceSpotlight } from "@/components/races/race-spotlight";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

export function HomePage() {
  const race = getNextRace();
  const statusLabel = race ? statusToLabel(getRaceStatus(race)) : "Aucune course active";
  const [hasLocalPrediction, setHasLocalPrediction] = useState(false);

  useEffect(() => {
    if (!race) return;
    setHasLocalPrediction(Boolean(readPredictionDraft(race.id)));
  }, [race]);

  return (
    <div className="space-y-6">
      <RacingShell className="space-y-4">
        <SectionHeader
          eyebrow="Mon Petit GP"
          title="Ton GP. Tes pronos."
          description="Version alpha de juillet : une expérience locale propre pour préparer, sauvegarder et vérifier ton prono."
        />
        <div className="grid gap-2 sm:grid-cols-3">
          <Link href="/pronostics">
            <Button fullWidth size="lg">
              Faire mon prono
            </Button>
          </Link>
          <Link href="/resultats">
            <Button variant="ghost" fullWidth size="lg">
              Voir mon prono
            </Button>
          </Link>
          <Link href="/classement">
            <Button variant="chip" fullWidth size="lg">
              Classement
            </Button>
          </Link>
        </div>
      </RacingShell>

      {race ? <RaceSpotlight race={race} statusText={statusLabel} /> : null}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <SectionHeader title="État alpha locale" />
          <ul className="space-y-2 text-sm text-zinc-200">
            <li className="rounded-xl bg-white/5 px-3 py-2">Prono enregistré en localStorage sur cet appareil</li>
            <li className="rounded-xl bg-white/5 px-3 py-2">Sélection pilote + anti-doublons podium</li>
            <li className="rounded-xl bg-white/5 px-3 py-2">Calcul du score prêt quand résultat local renseigné</li>
          </ul>
        </Card>

        <Card className="space-y-3">
          <SectionHeader title="Parcours de test juillet" />
          <div className="grid gap-2 text-sm">
            <Step label="01" text="Remplis ton prono sur /pronostics." />
            <Step label="02" text="Vérifie l’état sauvegardé sur /resultats." />
            <Step label="03" text="Renseigne un résultat local pour calculer le score." />
          </div>
          <Badge tone="warning">
            Alpha locale — tes pronos sont sauvegardés sur cet appareil. Les comptes et ligues en ligne arrivent bientôt.
          </Badge>
        </Card>
      </div>

      {race ? <LocalPredictionStatus hasLocalPrediction={hasLocalPrediction} /> : null}
    </div>
  );
}

function statusToLabel(status: "upcoming" | "open" | "locked" | "done"): string {
  if (status === "open") return "Prono ouvert";
  if (status === "locked") return "Prono verrouillé";
  if (status === "done") return "Résultat en attente";
  return "Prochain GP";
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

function LocalPredictionStatus({ hasLocalPrediction }: { hasLocalPrediction: boolean }) {
  return (
    <Card className="space-y-2">
      <SectionHeader title="Mon prono local" />
      <p className="text-sm text-zinc-300">
        Statut actuel : {hasLocalPrediction ? "Prono sauvegardé sur cet appareil" : "Aucun prono sauvegardé pour cette course"}.
      </p>
      <Link href="/pronostics">
        <Button variant="ghost">Ouvrir les pronostics</Button>
      </Link>
    </Card>
  );
}
