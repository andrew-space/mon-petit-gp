# Règles de scoring — Mon Petit GP

> Implémentées dans `src/lib/domain/scoring.ts` sous forme de fonction pure.  
> Version MVP — validée pour la saison 2026.

---

## Points par Grand Prix

| Pick | Points |
|---|---|
| P1 exact (bon vainqueur) | **10 pts** |
| P2 exact (bon 2e) | **8 pts** |
| P3 exact (bon 3e) | **6 pts** |
| Pilote sur le podium, mauvaise position | **+3 pts** |
| Pole position exacte | **5 pts** |
| Meilleur tour exact | **5 pts** |
| 🎯 Bonus podium parfait (les 3 dans l'ordre) | **+10 pts** |
| **Maximum total** | **44 pts** |

---

## Détail des règles

### Podium (P1 / P2 / P3)

Chaque position est évaluée indépendamment :

- **Exact** : le pilote choisi est à la bonne place dans le résultat officiel.  
  → P1 = **10 pts**, P2 = **8 pts**, P3 = **6 pts**.
- **Sur le podium, mauvaise place** : le pilote finit bien dans le top 3, mais pas à la position pronostiquée.  
  → **+3 pts** (par position concernée).
- **Absent du podium** : **0 pt**.

### Bonus podium parfait

Si les 3 positions P1 / P2 / P3 sont toutes exactes dans le bon ordre : **+10 pts bonus**.  
Ce bonus s'ajoute aux 24 pts du podium parfait (10+8+6), soit **34 pts** rien que pour le podium.

### Pole position

- Le pilote choisi signe la pole → **5 pts**.
- Sinon → 0 pt.

### Meilleur tour

- Le pilote choisi réalise le meilleur tour en course → **5 pts**.
- Sinon → 0 pt.

---

## Décomposition du maximum (44 pts)

| Catégorie | Pts |
|---|---|
| P1 exact | 10 |
| P2 exact | 8 |
| P3 exact | 6 |
| Bonus podium parfait | 10 |
| Pole exacte | 5 |
| Meilleur tour exact | 5 |
| **Total max** | **44** |

---

## Exemples de calcul

### Podium parfait (44 pts)

| Pick | Résultat officiel | Points |
|---|---|---|
| P1 : Antonelli | P1 : Antonelli ✓ | 10 |
| P2 : Leclerc | P2 : Leclerc ✓ | 8 |
| P3 : Piastri | P3 : Piastri ✓ | 6 |
| Bonus podium parfait | ✓ | 10 |
| Pole : Antonelli | Pole : Antonelli ✓ | 5 |
| Meilleur tour : Hamilton | Meilleur tour : Hamilton ✓ | 5 |
| **Total** | | **44** |

---

### Scénario intermédiaire (21 pts)

| Pick | Résultat officiel | Points |
|---|---|---|
| P1 : Verstappen | P1 : Norris | 0 |
| P2 : Norris | P2 : Antonelli | Norris sur podium → +3 |
| P3 : Leclerc | P3 : Verstappen | Leclerc absent → 0 |
| Bonus podium parfait | ✗ | 0 |
| Pole : Leclerc | Pole : Leclerc ✓ | 5 |
| Meilleur tour : Hamilton | Meilleur tour : Hamilton ✓ | 5 |
| **Total** | | **13** |

---

### Scénario sans podium (10 pts)

| Pick | Résultat officiel | Points |
|---|---|---|
| P1 : Russell | P1 : Norris | 0 |
| P2 : Piastri | P2 : Leclerc | 0 |
| P3 : Sainz | P3 : Antonelli | 0 |
| Pole : Leclerc | Pole : Leclerc ✓ | 5 |
| Meilleur tour : Hamilton | Meilleur tour : Hamilton ✓ | 5 |
| **Total** | | **10** |

---

## Justification produit

Le système de scoring vise à :

1. **Récompenser la précision** — trouver exactement P1 vaut 10 pts, bien plus que simplement mettre un pilote du podium (3 pts).
2. **Rendre le podium parfait spectaculaire** — le bonus de +10 pts crée un moment de célébration fort dans l'application.
3. **Équilibrer pole et meilleur tour** — à 5 pts chacun, ils sont aussi importants l'un que l'autre.
4. **Garder une amplitude intéressante** — 0 à 44 pts par course donne assez d'écart pour que le classement bouge à chaque GP.

---

## Implémentation

```ts
import { calculateScore, SCORING_RULES } from "@/lib/domain/scoring";

const breakdown = calculateScore(prediction, officialResult);
// breakdown.total                 : 0–44
// breakdown.max                   : 44
// breakdown.p1Points              : 0 ou 10
// breakdown.p2Points              : 0 ou 8
// breakdown.p3Points              : 0 ou 6
// breakdown.podiumMisplacedPoints : 0, 3, 6 ou 9
// breakdown.polePoints            : 0 ou 5
// breakdown.fastestLapPoints      : 0 ou 5
// breakdown.bonusPerfectPodium    : 0 ou 10
// breakdown.details               : string[] lisible pour l'UI
```

---

## Évolutions futures envisagées

| # | Idée | Note |
|---|---|---|
| 1 | Bonus safety car / abandon prédit | Complexe, post-MVP |
| 2 | Pénalité prono incomplet non soumis avant deadline | À discuter |
| 3 | Multiplicateurs de difficulté par circuit | Fun, post-MVP |

Ces évolutions ne seront pas ajoutées avant validation du scoring de base en production.

