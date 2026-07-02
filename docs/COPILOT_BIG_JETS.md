# Copilot - gros jets pour Mon Petit GP

Ne pas travailler en 1000 prompts. Faire un jet, tester, commit, puis passer au suivant.

## Instruction globale a mettre dans `.github/copilot-instructions.md`

```text
Tu travailles sur Mon Petit GP, un jeu web de pronostics Grand Prix entre amis.

Regles absolues :
- Ne jamais reecrire toute l'application sans raison.
- Preserver l'UX validee du prototype V56.
- TypeScript strict.
- Separer domaine pur, composants UI, acces Supabase et routes serveur.
- Ne jamais mettre de cle privee Supabase ou Stripe cote client.
- RLS Supabase obligatoire pour toute table utilisateur.
- Le produit n'est pas un service de paris : aucun argent reel lie aux pronostics ou resultats sportifs.
- Les skins sont cosmetiques uniquement.
- Ne pas utiliser de logos officiels F1/equipes/circuits sans licence.
- Apres chaque gros changement, donner la liste des fichiers modifies et les tests a lancer.
```

---

## Jet 0 - Repo, sauvegarde, deploiement legacy

```text
Je pars d'un fichier HTML prototype nomme mon-petit-gp-v56-driver-scroll-fix.html.

Cree une structure de repo propre pour commencer la migration, sans transformer encore le prototype.

A faire :
1. Creer un dossier legacy/ et y placer une copie du HTML sous legacy/mon-petit-gp-v56.html.
2. Creer un dossier public/ et y placer une copie public/legacy-v56.html.
3. Creer README.md avec objectif produit, stack cible, consigne de ne pas casser la version legacy.
4. Creer .gitignore adapte Node/Next/Vercel/env.
5. Ne pas modifier le contenu du HTML legacy sauf le title si necessaire.

A la fin, resume uniquement les fichiers crees et la commande git commit suggeree.
```

## Jet 1 - Squelette Next.js + Supabase

```text
Cree le squelette Next.js TypeScript autour du prototype legacy.

Contraintes :
- App Router.
- TypeScript strict.
- CSS global avec tokens Mon Petit GP repris depuis le prototype : rouge, carbone, or, vert, radius.
- Ne migre pas encore toute l'UI.
- Cree les routes : /, /pronos/[raceId], /resultats/[raceId], /classement, /ligues, /profil, /regles, /confidentialite, /mentions-legales, /cookies.
- Cree src/lib/supabase/client.ts et src/lib/supabase/server.ts.
- Cree src/lib/env.ts.
- Cree .env.example.
- La page d'accueil doit avoir un lien vers /legacy-v56.html et une carte “Migration en cours”.

A la fin : donne les commandes npm a lancer, indique comment tester build/lint, ne touche pas au fichier legacy.
```

## Jet 2 - Extraction domaine depuis le HTML V56

```text
Extrais du prototype V56 la logique metier pure vers des modules TypeScript.

A creer :
- src/domain/types.ts
- src/domain/scoring.ts
- src/domain/drivers.ts
- src/domain/races.ts
- src/domain/predictions.ts
- src/domain/format.ts

A extraire :
- types Driver, Race, Prediction, OfficialResult, ScoreBreakdown, League, Profile.
- donnees pilotes actuelles et fallback equipe/couleur.
- regles de scoring actuelles : P1 7 pts, P2 5 pts, P3 3 pts, pole 5 pts, fastest lap 3 pts.
- fonction calculateScore pure sans DOM.
- fonction validatePrediction qui interdit les doublons podium et verifie les 5 picks.
- helpers de formatage safe.

Contraintes :
- Ne modifie pas encore les ecrans Next.
- Le code doit etre independant de window/document/localStorage.
- Ajoute tests simples si Vitest existe ; sinon cree docs/SCORING_TEST_CASES.md.

A la fin, donne les fichiers crees et 5 cas de test manuels.
```

## Jet 3 - Ecran pronos Next connecte au domaine

```text
Implemente /pronos/[raceId] en Next/React a partir de la logique domaine extraite.

Objectif : reproduire le comportement du prototype V56, pas refaire le design.

A creer :
- src/components/driver-picker/DriverPickerGrid.tsx
- src/components/prediction/PredictionTargetCard.tsx
- src/components/prediction/MiniPickBar.tsx
- src/features/predictions/usePredictionDraft.ts
- src/features/predictions/PredictionScreen.tsx

Comportements :
- 5 choix : P1, P2, P3, pole, meilleur tour.
- P1/P2/P3 ne peuvent pas utiliser deux fois le meme pilote.
- passage automatique au prochain choix vide.
- sauvegarde brouillon localStorage.
- bouton validation desactive tant que les 5 choix ne sont pas remplis.
- affichage desktop/mobile propre, inspire V48/V55/V56.

Contraintes :
- Pas encore Supabase obligatoire : si user non connecte, rester en local.
- Ne pas introduire d'ad dans cet ecran.
- Ne pas casser /legacy-v56.html.

A la fin, indique comment tester sur mobile et desktop.
```

## Jet 4 - Supabase Auth + ligues + pronos persistés

```text
Branche Supabase Auth et les tables de ligue/pronos.

Utilise supabase/migrations/0001_init.sql comme reference.

A faire :
1. Installer Supabase JS si pas deja fait.
2. Ajouter login magic link + Google OAuth.
3. Creer page /profil avec etat connecte/deconnecte.
4. Creer page /ligues : creer ligue, rejoindre par code, voir ligues du user.
5. Lorsqu'un user connecte valide un prono, ecrire dans Supabase predictions.
6. Si un brouillon local existe, proposer de l'importer apres connexion.
7. Respecter les RLS : aucune requete ne doit supposer un acces admin cote client.

Contraintes :
- Ne jamais exposer SUPABASE_SERVICE_ROLE_KEY au client.
- Si Supabase est absent ou env manquantes, afficher un mode local propre.
- Les pronos d'une ligue ne sont visibles par les autres membres qu'apres lock/results.

A la fin, donne les env necessaires et les tests manuels avec 2 comptes.
```

## Jet 5 - Resultats, classement et scoring serveur

```text
Migre les resultats et classements vers Supabase.

A faire :
- Page /resultats/[raceId] : affiche resultat officiel, score du user, breakdown.
- Page /classement : classement par ligue active et saison.
- Creer fonction serveur recomputeScoresForRace(raceId).
- Ajouter route admin ou script serveur pour publier official_results.
- A publication d'un resultat, calculer les scores de toutes les predictions submitted/locked.
- Garder un fallback demo si aucun resultat officiel.

Contraintes :
- Le scoring doit utiliser src/domain/scoring.ts, pas une duplication.
- Ne pas calculer les points uniquement cote client.
- Ne pas afficher les pronos des autres avant lock_at.

A la fin, indique comment simuler un resultat officiel et verifier le classement.
```

## Jet 6 - Monetisation preparee sans activation agressive

```text
Prepare la monetisation sans l'activer partout.

A faire :
1. Creer src/features/monetization/AdSlot.tsx avec rendu placeholder par defaut.
2. Ajouter placements display uniquement sur : home bas de page, resultats apres contenu, pages GP publiques.
3. Ne rien afficher sur /pronos/[raceId].
4. Creer UI “skins bientot” dans /profil : skins gratuits + premium verrouilles.
5. Preparer route api/stripe/webhook mais laisser Stripe desactive sans env.
6. Ajouter pages /confidentialite, /mentions-legales, /cookies avec contenu placeholder a finaliser juridiquement.

Contraintes :
- Aucun achat ne doit influencer score/prono/classement.
- Aucun ad script ne doit se charger avant consentement utilisateur en zone EEA/UK/CH.
- Ne pas mettre d'appel a l'action du type “clique sur la pub”.

A la fin, liste les TODO juridiques avant production.
```

## Jet 7 - Audit MVP

```text
Fais un audit de preparation MVP.

A verifier : build production, aucune cle secrete client, RLS active, ecran pronos mobile scrollable, ligues avec 2 comptes, scoring exact, logout/login, import localStorage V56, disclaimer non affilie, aucune monetisation intrusive.

Produis docs/MVP_AUDIT.md avec bugs bloquants, bugs non bloquants, dette technique et prochaine version. Ne corrige que les bugs bloquants evidents.
```
