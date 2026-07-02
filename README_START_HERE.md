# Mon Petit GP — pack de passage VS Code

Objectif : passer du prototype HTML single-file V56 à une vraie app maintenable, sans demander à Copilot 1000 petites modifications.

Ce pack est pensé pour travailler par gros jets : un jet = une grosse étape claire, avec un prompt unique, des fichiers à créer/modifier et une checklist de validation.

---

## Décision stack recommandée

### Choix principal

- **Frontend / app** : Next.js + TypeScript, déployé sur Vercel.
- **Base de données / comptes** : Supabase Auth + Postgres + Row Level Security.
- **Paiement plus tard** : Stripe Checkout + webhook serveur.
- **Ads plus tard** : Google AdSense ou autre régie display, uniquement après CMP/cookies/privacy propre.
- **État local** : localStorage conservé uniquement pour brouillon offline et migration des anciens joueurs.

### Pourquoi pas Firebase en premier

Firebase est très bon pour du temps réel simple, mais ton produit est naturellement relationnel : joueurs, ligues, membres, GP, pronos, résultats, scores, skins, droits d'achat. Ces objets se requêtent mieux en SQL qu'en documents imbriqués.

### Pourquoi Next.js plutôt que simple Vite

Vite serait plus léger pour migrer le prototype. Mais tu veux des comptes, de la monétisation, des skins, des pages publiques et des webhooks. Next.js donne tout de suite :

- routes serveur pour Stripe/webhooks ;
- pages publiques plus SEO-friendly pour plus tard ;
- déploiement simple sur Vercel ;
- séparation claire app / server / domain.

---

## État actuel du prototype à préserver

Le fichier actuel est un gros prototype local avec :

- écran onboarding local ;
- accueil ;
- pronos ;
- résultats ;
- classement ;
- ligues ;
- profil ;
- détail GP ;
- localStorage ;
- API F1 fallback ;
- scoring ;
- export partage ;
- grille pilotes stabilisée par les couches V48/V55/V56.

Priorité : ne pas refaire le design à zéro. On migre d'abord le comportement et les données, puis on nettoie l'UI.

---

## Organisation cible du projet

```txt
mon-petit-gp/
  app/
    layout.tsx
    page.tsx
    pronos/[raceId]/page.tsx
    resultats/[raceId]/page.tsx
    classement/page.tsx
    ligues/page.tsx
    profil/page.tsx
    auth/callback/route.ts
    api/
      stripe/webhook/route.ts
      cron/fetch-results/route.ts
  src/
    components/
      app-nav/
      driver-picker/
      race-card/
      score-card/
      share-card/
    features/
      auth/
      leagues/
      predictions/
      results/
      profile/
      monetization/
    domain/
      f1/
      scoring/
      skins/
      leagues/
    lib/
      supabase/
      local-storage/
      analytics/
      env.ts
    styles/
      globals.css
      tokens.css
  supabase/
    migrations/
      0001_init.sql
      0002_rls.sql
      0003_seed_demo.sql
  docs/
    ARCHITECTURE.md
    COPILOT_BIG_JETS.md
    MONETIZATION_PRIVACY.md
    QA_CHECKLIST.md
  .github/
    copilot-instructions.md
  .env.local
```

---

## Séquence de migration recommandée

### Jet 0 — Sauvegarde et déploiement statique du prototype

But : avoir une version V56 consultable en ligne avant de casser quoi que ce soit.

1. Créer un repo GitHub.
2. Mettre le HTML actuel dans `legacy/mon-petit-gp-v56.html`.
3. Ajouter aussi une copie `public/legacy-v56.html`.
4. Déployer sur Vercel.
5. Tagger `v56-legacy-stable` dans Git.

Résultat attendu : URL Vercel qui affiche le prototype actuel.

### Jet 1 — Créer le squelette Next/Supabase

But : structure propre sans encore migrer toute l'UI.

1. Créer Next.js TypeScript.
2. Ajouter Supabase client/server.
3. Ajouter fichiers `.env.example`.
4. Ajouter routes principales vides.
5. Ajouter layout/app nav minimal.
6. Ajouter CSS tokens à partir du prototype.

Résultat attendu : app Next qui build, navigue entre pages vides et reprend la palette Mon Petit GP.

### Jet 2 — Extraire le domaine depuis le HTML

But : sortir les constantes et fonctions pures du HTML.

À extraire dans `src/domain` :

- pilotes ;
- équipes ;
- calendrier GP ;
- scoring ;
- types Prediction, Race, Driver, League ;
- fonctions de formatage sans DOM.

Résultat attendu : tests simples de scoring passent sans navigateur.

### Jet 3 — Migrer l'UX pronos

But : reproduire l'écran pronos avec composants propres.

Composants :

- `PredictionTargetCarousel` ;
- `DriverPickerGrid` ;
- `PredictionProgress` ;
- `RacePronoHero` ;
- `SubmitPredictionButton`.

Résultat attendu : l'utilisateur peut choisir P1/P2/P3/Pole/Tour, sauvegarder localement puis envoyer vers Supabase si connecté.

### Jet 4 — Comptes, ligues, Supabase

But : transformer le mode local en vrai produit multi-utilisateur.

À faire :

- Supabase Auth email magic link + Google OAuth ;
- table `profiles` ;
- création ligue ;
- rejoindre par code ;
- membres ;
- pronos par joueur et GP ;
- RLS activée partout.

Résultat attendu : deux comptes différents peuvent rejoindre la même ligue et voir un classement partagé.

### Jet 5 — Résultats, scoring serveur et admin léger

But : ne plus dépendre seulement du client pour les résultats.

À faire :

- table `official_results` ;
- calcul de score côté serveur ;
- page admin minimale protégée ;
- cron de récupération résultats F1 plus tard ;
- recompute scores à la publication du résultat.

Résultat attendu : un résultat officiel publié calcule les scores et bloque les pronos.

### Jet 6 — Monétisation propre

But : préparer l'argent sans salir le produit.

Ordre recommandé :

1. Display léger sur pages non critiques.
2. Skins cosmétiques gratuits.
3. Skins payants via Stripe.
4. Pack ligue premium si usage réel.

Ne pas mettre d'achat dans le flux de prono au départ.

---

## Règles de produit importantes

### Pronos ≠ paris

Ne jamais présenter l'app comme un service de betting. Les “cotes” actuelles doivent rester des indicateurs fun. Renommer possible plus tard :

- indice paddock ;
- tendance ;
- favori communauté ;
- momentum.

Aucun argent réel lié au résultat sportif.

### Skins

Skins = uniquement cosmétique :

- thèmes visuels ;
- cadres de carte partage ;
- badges profil ;
- animations légères ;
- habillages de ligue.

Pas de pay-to-win, pas de lootbox aléatoire.

### Ads

Pas d'ads :

- sur le bouton validation ;
- entre un choix pilote et la validation ;
- déguisées en CTA ;
- proches d'éléments cliquables.

Bons emplacements :

- sous résultats ;
- pages publiques GP ;
- page classement après contenu principal ;
- homepage sous la zone héro ;
- footer.

### Marque F1

Rester très prudent : éviter logos officiels, typographies officielles, impression d'affiliation. Préférer “jeu de pronos motorsport / Grand Prix entre amis” dans les textes publics. Ajouter un disclaimer “Non affilié”.

---

## Variables d'environnement cibles

Voir `docs/ENV_EXAMPLE.env`.

---

## Livrables dans ce pack

- `README_START_HERE.md` : ce fichier.
- `docs/ARCHITECTURE.md` : décision stack + modèle technique.
- `docs/COPILOT_BIG_JETS.md` : 7 prompts gros jets.
- `docs/MONETIZATION_PRIVACY.md` : ads, skins, RGPD, marque.
- `docs/QA_CHECKLIST.md` : tests avant/après migration.
- `supabase/migrations/0001_init.sql` : schéma Supabase de départ.
- `.github/copilot-instructions.md` : règles à donner à Copilot dans le repo.
