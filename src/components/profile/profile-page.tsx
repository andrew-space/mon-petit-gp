"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

const PROFILE_KEY = "mpgp:profile:pseudo";

export function ProfilePage() {
  const [pseudo, setPseudo] = useState("Pilote local");
  const [draftPseudo, setDraftPseudo] = useState("Pilote local");
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(PROFILE_KEY);
    if (saved) {
      setPseudo(saved);
      setDraftPseudo(saved);
    }
  }, []);

  function savePseudo() {
    if (typeof window === "undefined") return;
    const cleaned = draftPseudo.trim() || "Pilote local";
    window.localStorage.setItem(PROFILE_KEY, cleaned);
    setPseudo(cleaned);
    setSavedAt(new Date().toLocaleString("fr-FR"));
  }

  return (
    <div className="space-y-5">
      <RacingShell className="space-y-3">
        <SectionHeader
          eyebrow="Profil"
          title={pseudo}
          description="Profil local simple pour l’alpha. Compte en ligne bientôt."
        />
      </RacingShell>

      <Card className="space-y-3">
        <SectionHeader title="Pseudo local" />
        <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
          <input
            value={draftPseudo}
            onChange={(event) => setDraftPseudo(event.target.value)}
            placeholder="Ton pseudo local"
            className="rounded-2xl border border-white/10 bg-zinc-900/80 px-3 py-2 text-sm text-white outline-none focus:border-racing/50"
          />
          <button
            type="button"
            onClick={savePseudo}
            className="rounded-2xl border border-racing/45 bg-racing/15 px-4 py-2 text-sm font-semibold text-white hover:bg-racing/25"
          >
            Sauvegarder
          </button>
        </div>
        <p className="text-xs text-zinc-400">{savedAt ? `Dernière sauvegarde : ${savedAt}` : "Aucune sauvegarde récente."}</p>
      </Card>

      <Card className="space-y-2">
        <SectionHeader title="État du compte" />
        <p className="text-sm text-zinc-300">Compte en ligne bientôt.</p>
        <Link href="/ligues">
          <Button variant="ghost">Ouvrir Ligues en ligne bientôt</Button>
        </Link>
      </Card>
    </div>
  );
}
