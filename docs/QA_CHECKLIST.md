# QA checklist - Mon Petit GP

## Avant migration

- [ ] Le fichier V56 original est sauvegarde dans `legacy/`.
- [ ] Une version Vercel legacy fonctionne.
- [ ] Le repo est sur GitHub.
- [ ] Tag Git `v56-legacy-stable` cree.

## Build

- [ ] `npm run dev` demarre.
- [ ] `npm run build` passe.
- [ ] `npm run lint` passe ou dette documentee.
- [ ] Aucune variable secrete exposee cote client.

## UX pronos

- [ ] Choix P1/P2/P3/Pole/Tour possible.
- [ ] Doublon podium impossible.
- [ ] Bouton validation desactive si choix incomplets.
- [ ] Brouillon sauvegarde localement.
- [ ] Import brouillon local apres login.
- [ ] Mobile 360px : grille scrollable.
- [ ] Desktop : noms pilotes lisibles.

## Comptes

- [ ] Login magic link.
- [ ] Login Google si active.
- [ ] Logout.
- [ ] Profil cree au premier login.
- [ ] Pseudo modifiable.

## Ligues

- [ ] Creer ligue.
- [ ] Rejoindre par code.
- [ ] Deux comptes dans meme ligue.
- [ ] Un compte externe ne lit pas une ligue privee.
- [ ] Owner visible.

## Scores

- [ ] Score perfect attendu.
- [ ] Score zero attendu.
- [ ] Pole calculee.
- [ ] Fastest lap calcule.
- [ ] Classement trie correctement.
- [ ] Recompute apres resultat officiel.

## Securite Supabase

- [ ] RLS activee sur toutes les tables user.
- [ ] Client utilise anon key uniquement.
- [ ] Service role uniquement serveur.
- [ ] Policies testees avec deux users.

## Monetisation

- [ ] Aucun ad sur ecran pronos.
- [ ] Ad placeholders desactivables.
- [ ] Pages confidentialite/cookies presentes.
- [ ] CMP prevue avant AdSense.
- [ ] Stripe webhook verifie les paiements.
- [ ] Skins cosmetiques uniquement.

## Marque

- [ ] Disclaimer non affilie visible.
- [ ] Aucun logo F1 officiel.
- [ ] Aucun logo equipe officiel.
- [ ] Sources/licences circuits documentees.
