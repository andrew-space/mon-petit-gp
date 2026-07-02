# Monetisation, confidentialite, marque - bonnes pratiques

## Positionnement produit

Mon Petit GP doit rester un jeu social de pronostics entre amis, pas une app de paris.

Recommandation : remplacer progressivement le mot “cote” visible par un vocabulaire plus safe :

- tendance ;
- favori paddock ;
- indice ;
- momentum ;
- popularite.

Le texte interne peut garder `odd` dans le code si besoin, mais l'UI publique doit eviter l'ambiguite betting.

## Display ads

### A faire

- Charger les ads uniquement apres consentement si necessaire.
- Commencer avec des placeholders `AdSlot`.
- Mesurer l'impact UX avant d'activer une vraie regie.
- Garder le layout stable pour eviter les sauts.
- Mettre un label “Publicite” clair.

### Bons emplacements

- Home sous le contenu principal.
- Page resultats apres le score et la carte de partage.
- Pages publiques GP.
- Page classement apres le podium.

### A eviter

- Aucun ad sur l'ecran de selection des pilotes.
- Aucun ad proche du bouton “Valider”.
- Pas d'interstitiel avant ou apres un prono.
- Pas de bouton ou texte incitant a cliquer.

## CMP / cookies

Avant AdSense ou tracking marketing en production :

- Ajouter une CMP adaptee EEA/UK/CH si trafic europeen.
- Bloquer les scripts ads/analytics avant choix si requis.
- Prevoir pages : confidentialite, cookies, mentions legales.
- Prevoir bouton “Modifier mes choix cookies”.

## Skins

### Skins gratuits MVP

- theme carbone rouge ;
- theme nuit ;
- cadre de carte partage ;
- badge fondateur ;
- avatar initiales.

### Skins payants plus tard

- pack de cadres de partage ;
- themes de ligue ;
- badge saison ;
- animation podium ;
- couleurs de profil.

### Regles

- Cosmetique uniquement.
- Pas d'avantage de score.
- Pas de random paid lootbox.
- Pas d'utilisation de logos F1/equipes sans licence.
- Prevoir remboursement/support si paiement.

## Stripe

Architecture :

1. L'utilisateur clique “acheter skin”.
2. Le serveur cree une Checkout Session Stripe.
3. Stripe renvoie l'utilisateur vers l'app.
4. Le webhook confirme le paiement.
5. Le serveur ecrit `user_entitlements`.
6. Le client lit les entitlements depuis Supabase.

Ne jamais accorder un skin payant uniquement parce que le client dit “success”. Toujours attendre le webhook.

## Marque et F1

Regles prudentes :

- Ne pas utiliser de logo officiel F1.
- Ne pas utiliser de logo officiel d'equipe.
- Ne pas utiliser les typographies officielles.
- Ajouter un disclaimer : “Application non officielle, non affiliee a Formula 1, FIA, equipes ou promoteurs.”
- Preferer “Grand Prix”, “motorsport”, “paddock”, “pilotes” dans le branding.
- Verifier les licences des SVG de circuits et des donnees.

## Donnees personnelles minimum

MVP :

- email via Supabase Auth ;
- pseudo ;
- ligues ;
- pronos ;
- scores ;
- entitlements skins.

Eviter au debut :

- date de naissance ;
- telephone ;
- geolocalisation ;
- tracking cross-site inutile.

## Pages legales a creer avant ouverture publique

- `/mentions-legales`
- `/confidentialite`
- `/cookies`
- `/conditions-utilisation`
- contact support
- disclaimer non-affiliation

Ces pages doivent etre relues avant monetisation reelle.
