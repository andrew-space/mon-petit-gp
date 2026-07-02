# Mon Petit GP

Base propre de migration pour **Mon Petit GP**, un jeu web de pronostics motorsport entre amis.

Cette version ne migre pas encore la logique complète du prototype HTML historique. Elle met en place :

- une app **Next.js + TypeScript + Tailwind CSS** ;
- une architecture de dossiers simple ;
- des routes principales placeholder ;
- un client **Supabase** prêt à être branché ;
- une route **`/legacy`** qui référence le prototype existant sans le modifier.

> Projet non affilié à un championnat officiel. Aucun logo officiel ni élément de marque sensible n'est utilisé ici.

---

## Prérequis

- **Node.js 20+**
- **npm 10+**

---

## Installation

```bash
npm install
```

---

## Lancer en local

```bash
npm run dev
```

Puis ouvrir :

- `http://localhost:3000` — app principale
- `http://localhost:3000/legacy` — prototype HTML d'origine pour comparaison

---

## Build de production

```bash
npm run build
npm run start
```

---

## Configuration Supabase

1. Créer un projet sur [supabase.com](https://supabase.com).
2. Copier `.env.example` vers `.env.local`.
3. Renseigner les valeurs :

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

| Variable | Usage |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL publique du projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique pour le client navigateur |
| `SUPABASE_SERVICE_ROLE_KEY` | Clé serveur pour les routes sécurisées (Jet 4+) |

Le schéma de base de données de départ est dans `supabase/migrations/0001_init.sql`.

---

## Déploiement sur Vercel

1. Pousser le projet sur GitHub.
2. Importer le repo dans [vercel.com](https://vercel.com).
3. Définir les trois variables d'environnement dans Vercel → Settings → Environment Variables.
4. Lancer le déploiement.

La route `/legacy` restera accessible tant que le fichier source reste dans `legacy/`.

---

## Structure du projet

```txt
src/
  app/                        routes Next.js App Router
    legacy/                   route /legacy + sous-route /legacy/prototype
    classement/ ligues/ ...   routes placeholder
  components/
    home/
    layout/                   AppShell, MainNav, MobileNav, PagePlaceholder
    leagues/
    predictions/
    profile/
    results/
  data/
    demo.ts                   données de démo typées
  lib/
    domain/                   logique métier pure (drivers, races, scoring…)
    storage/                  brouillons localStorage
    supabase/                 client Supabase navigateur
    navigation.ts             liste des routes de navigation
  types/
    domain.ts                 types TypeScript métier

legacy/                       prototype HTML original — ne pas modifier
supabase/migrations/          schéma SQL Supabase
docs/                         architecture, jets, checklist MVP
```

---

## Notes importantes

- Le fichier dans `legacy/` n'est **jamais modifié**.
- **Stripe** n'est pas encore codé.
- Les **publicités** ne sont pas encore codées.
- Aucune **API F1 payante** n'est branchée.
- Les données dans `src/data/demo.ts` sont des placeholders typés.

---

## Prochaines étapes (Jet 2)

1. Extraire les constantes métier du prototype legacy (pilotes, équipes, calendar, scoring).
2. Reproduire l'écran pronostics en composants React (`DriverPickerGrid`, `PredictionTargetCarousel`…).
3. Brancher Supabase Auth, profils, ligues et membres.
4. Ajouter le verrouillage des pronos avant course.
5. Publier résultats officiels et calcul de score côté serveur.
6. Préparer les skins cosmétiques, puis la monétisation.

---

## Documentation

| Fichier | Contenu |
|---|---|
| `README_START_HERE.md` | Vision produit et séquence de migration |
| `docs/ARCHITECTURE.md` | Décisions stack et modèle technique |
| `docs/COPILOT_BIG_JETS.md` | Prompts des 7 grands jets |
| `docs/MVP_CHECKLIST.md` | Checklist fonctionnalités MVP |
| `docs/MONETIZATION_PRIVACY.md` | Ads, skins, RGPD, marque |
| `docs/QA_CHECKLIST.md` | Tests avant/après migration |
