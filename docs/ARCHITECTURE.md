# Architecture cible - Mon Petit GP

## Stack recommandee

- Frontend : Next.js App Router + TypeScript.
- Hosting : Vercel.
- Backend : Supabase Auth + Postgres + Row Level Security.
- Paiement futur : Stripe Checkout + webhook serveur.
- Ads futures : display via AdSense ou autre regie, uniquement apres consentement/cookies/privacy.
- Mode offline : localStorage seulement pour brouillon et migration V56.

## Pourquoi cette stack

Mon Petit GP est relationnel : joueurs, ligues, membres, GP, pronos, resultats, scores, skins, droits d'achat. Postgres/Supabase est plus naturel que Firestore pour ces jointures et classements.

Next.js est plus lourd que Vite, mais il prepare mieux les routes serveur, les webhooks Stripe, le cron de resultats, les pages publiques SEO et le deploiement Vercel.

## Structure cible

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
      prediction/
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
      types.ts
      scoring.ts
      drivers.ts
      races.ts
      predictions.ts
      skins.ts
    lib/
      supabase/
      local-storage/
      analytics/
      env.ts
    styles/
      globals.css
      tokens.css
  supabase/migrations/
  docs/
  .github/copilot-instructions.md
```

## Regles de separation

### Domaine pur

Tout ce qui calcule ou normalise va dans `src/domain`, sans `window`, `document`, `localStorage` ni Supabase.

Exemples :

- `calculateScore(prediction, officialResult)` ;
- `validatePrediction(prediction)` ;
- `getRaceStatus(race, now)` ;
- `formatDriverName(driver)` ;
- `buildShareText(score)`.

### UI

Les composants React affichent et declenchent des actions, mais ne contiennent pas la logique metier complexe.

### Data access

Supabase est appele depuis des fonctions dediees dans `src/features/*/data.ts` ou `src/lib/supabase`.

### Server only

Les operations sensibles restent cote serveur :

- Stripe webhook ;
- recompute scores ;
- admin results ;
- service role Supabase ;
- cron F1.

## Donnees principales

- `profiles` : profil public minimal lie a `auth.users`.
- `leagues` : ligues privees.
- `league_members` : membres et roles.
- `races` : calendrier.
- `drivers` : pilotes par saison.
- `predictions` : 5 picks par user/race/league.
- `official_results` : resultats officiels.
- `scores` : score calcule par prediction.
- `skin_products` : catalogue cosmetique.
- `user_entitlements` : skins possedes.

## Visibilite des pronos

Avant lock :

- l'auteur peut lire/modifier son prono ;
- les autres membres ne le voient pas.

Apres lock ou resultat publie :

- les membres de la meme ligue peuvent voir les pronos soumis ;
- le classement devient partage.

## Monétisation technique

### Display ads

Un composant `AdSlot` rend un placeholder tant que les ads ne sont pas activees. Ne jamais afficher d'ads sur l'ecran de choix prono.

### Skins

Skins uniquement cosmetiques : themes, cadres de cartes, badges, animations legeres. Les droits sont stockes dans `user_entitlements` et accordes uniquement par webhook ou admin.

### Paiement

Stripe Checkout cree la session. Le webhook confirme. Supabase stocke l'entitlement. Le client ne decide jamais qu'un paiement est valide.

## Migration localStorage V56

Conserver un import depuis les cles existantes :

- `mon-petit-gp:v1:draft`
- `mon-petit-gp:v1:history`
- `mon-petit-gp:v1:leagues`
- `mon-petit-gp:v1:active-league`
- `mon-petit-gp:v1:player`
- `mon-petit-gp:v1:onboarded`

Flux recommande : apres login, afficher “Importer mes donnees locales”.
