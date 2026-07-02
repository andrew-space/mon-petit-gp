export default function Page() {
  return (
    <section className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-card p-6 shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-racing-glow">Legacy prototype</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Prototype HTML historique conservé intact</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300">
          Cette page référence directement le fichier situé dans le dossier legacy du projet, sans le modifier. Elle
          sert de point de comparaison pendant la migration progressive vers Next.js.
        </p>
        <a
          href="/legacy/prototype"
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex rounded-full border border-racing/50 bg-racing/15 px-5 py-3 text-sm font-medium text-white"
        >
          Ouvrir le prototype dans un nouvel onglet
        </a>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-panel">
        <iframe
          title="Prototype Mon Petit GP legacy"
          src="/legacy/prototype"
          className="min-h-[75vh] w-full"
        />
      </div>
    </section>
  );
}
