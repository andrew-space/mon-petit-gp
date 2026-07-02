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

Architecture cible : Next.js App Router + TypeScript + Supabase + Vercel. Stripe et display ads seulement plus tard.
