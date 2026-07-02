import { PagePlaceholder } from "@/components/layout/page-placeholder";

export function ResultsPage() {
  return (
    <PagePlaceholder
      eyebrow="Résultats"
      title="Zone résultats prête pour les données officielles et le scoring serveur."
      description="Cette page accueillera plus tard les résultats officiels, le recalcul des points et le partage de score. Pour l’instant, elle pose l’espace produit sans brancher d’API F1 payante."
    >
      <div className="rounded-3xl border border-white/10 bg-card p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-muted p-4">
            <p className="text-sm text-zinc-400">Podium</p>
            <p className="mt-2 text-white">À publier depuis Supabase</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-muted p-4">
            <p className="text-sm text-zinc-400">Pole</p>
            <p className="mt-2 text-white">Calcul prêt côté domaine</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-muted p-4">
            <p className="text-sm text-zinc-400">Meilleur tour</p>
            <p className="mt-2 text-white">À connecter plus tard</p>
          </div>
        </div>
      </div>
    </PagePlaceholder>
  );
}
