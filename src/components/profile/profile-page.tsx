import { demoProfiles, demoSkins } from "@/data/demo";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export function ProfilePage() {
  const profile = demoProfiles[0];
  const activeSkin = demoSkins.find((skin) => skin.id === profile?.skinId);

  return (
    <PagePlaceholder
      eyebrow="Profil"
      title="Socle prêt pour comptes, préférences et skins cosmétiques."
      description="Le profil prépare déjà l’accueil des données Supabase Auth, du profil public, des préférences de joueur et des skins purement visuels à venir."
    >
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="rounded-3xl border border-white/10 bg-card p-6">
          <p className="text-sm text-zinc-400">Pseudo</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">{profile?.displayName}</h2>
          <p className="mt-3 text-sm text-zinc-300">{profile?.bio}</p>
        </aside>

        <section className="rounded-3xl border border-white/10 bg-card p-6">
          <p className="text-sm text-zinc-400">Skin actif</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{activeSkin?.name}</h3>
          <div className="mt-4 flex gap-3">
            <span
              className="h-10 w-10 rounded-full border border-white/10"
              style={{ backgroundColor: activeSkin?.theme.background }}
            />
            <span
              className="h-10 w-10 rounded-full border border-white/10"
              style={{ backgroundColor: activeSkin?.theme.surface }}
            />
            <span
              className="h-10 w-10 rounded-full border border-white/10"
              style={{ backgroundColor: activeSkin?.theme.accent }}
            />
          </div>
        </section>
      </div>
    </PagePlaceholder>
  );
}
