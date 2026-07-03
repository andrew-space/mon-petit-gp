import Link from "next/link";

import { demoLeague, demoLeagueMembers } from "@/data/demo-leagues";
import { demoProfiles, demoSkins } from "@/data/demo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

export function ProfilePage() {
  const profile = demoProfiles[0];
  const skin = demoSkins.find((entry) => entry.id === profile?.skinId) ?? demoSkins[0];
  const me = demoLeagueMembers.find((member) => member.me);
  const seasonPoints = me?.points ?? 0;

  return (
    <div className="space-y-5">
      <RacingShell className="space-y-3">
        <SectionHeader
          eyebrow="Profil"
          title={profile?.displayName ?? "Profil demo"}
          description="Pseudo local, stats de saison et aperçu des skins cosmétiques."
        />
        <p className="text-xs text-zinc-400">Connexion bientôt : le profil sera synchronisé en ligne.</p>
      </RacingShell>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <Card className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="grid h-16 w-16 place-items-center rounded-full border border-racing/35 bg-racing/15 text-xl font-black text-white">
              {profile?.displayName.slice(0, 3).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-semibold text-white">{profile?.displayName}</p>
              <p className="text-sm text-zinc-400">
                {demoLeague.name} · {demoLeague.inviteCode}
              </p>
            </div>
          </div>
          <p className="text-sm text-zinc-300">{profile?.bio}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <ProfileStat label="Points saison" value={`${seasonPoints}`} />
            <ProfileStat label="Rang ligue" value={`#${me?.rank ?? "-"}`} />
            <ProfileStat label="Hits" value={me?.hits.length ? me.hits.join(" · ") : "Aucun"} />
            <ProfileStat label="Mode" value="Local" />
          </div>
          <Link href="/resultats">
            <Button fullWidth variant="ghost">
              Voir mes résultats
            </Button>
          </Link>
        </Card>

        <Card className="space-y-4">
          <SectionHeader title="Skins cosmétiques (preview)" />
          <div className="rounded-2xl border border-white/10 bg-zinc-950 p-4">
            <p className="text-sm font-semibold text-white">{skin.name}</p>
            <p className="text-xs text-zinc-400">
              Rareté: {skin.rarity} · Déblocage: {skin.unlockType}
            </p>
            <div className="mt-3 flex gap-2">
              <span className="h-8 w-8 rounded-full border border-white/10" style={{ background: skin.theme.background }} />
              <span className="h-8 w-8 rounded-full border border-white/10" style={{ background: skin.theme.surface }} />
              <span className="h-8 w-8 rounded-full border border-white/10" style={{ background: skin.theme.accent }} />
            </div>
          </div>
          <Badge tone="warning">Connexion bientôt</Badge>
        </Card>
      </div>
    </div>
  );
}

interface ProfileStatProps {
  label: string;
  value: string;
}

function ProfileStat({ label, value }: ProfileStatProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <p className="text-[11px] uppercase tracking-[0.14em] text-zinc-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
