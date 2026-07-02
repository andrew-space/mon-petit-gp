# Checklist MVP — Mon Petit GP

## Fonctionnalités coeur

- [ ] Comptes (inscription, connexion, déconnexion via Supabase Auth)
- [ ] Création ligue (nom, code d'invitation auto-généré)
- [ ] Rejoindre une ligue (par code d'invitation)
- [ ] Faire un pronostic (P1 / P2 / P3 / Pole / Meilleur tour)
- [ ] Verrouillage des pronos avant le départ de la course
- [ ] Calcul du score (logique dans `src/lib/domain/scoring.ts`, trigger Supabase côté serveur)
- [ ] Classement ligue (points accumulés sur la saison)
- [ ] Profil joueur (pseudo, préférences, historique)
- [ ] Partage du résultat (carte image ou texte copiable)

## Plus tard

- [ ] Skins cosmétiques (thèmes visuels, badges, cadres de carte partage)
- [ ] Display ads (sous résultats, pages publiques GP, classement)
- [ ] Stripe (skins premium, pack ligue)
- [ ] Cron auto de récupération des résultats officiels
- [ ] App admin légère pour publier les résultats manuellement

## Contraintes produit à ne jamais oublier

- Pronos ≠ paris. Aucun argent réel lié aux résultats sportifs.
- Pas de logos officiels F1, pas de marques réelles dans l'UI produit.
- Ads : jamais dans le flux de prono, jamais entre un choix pilote et la validation.
- Skins : uniquement cosmétiques, pas de pay-to-win.
