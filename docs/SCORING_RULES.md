# Règles de scoring — Mon Petit GP

> Ces règles sont extraites directement du prototype legacy V56 (fonctions `calculateScore` et `TARGET_META`).
> Elles sont implémentées dans `src/lib/domain/scoring.ts` comme fonction pure.

---

## Score par Grand Prix

| Pick | Points |
|---|---|
| P1 exact (bon vainqueur) | **7 pts** |
| P2 exact (bon 2e) | **5 pts** |
| P3 exact (bon 3e) | **3 pts** |
| Pilote sur le podium, mauvaise position | **1 pt** |
| Pole position exacte | **5 pts** |
| Meilleur tour exact | **3 pts** |
| **Maximum total** | **23 pts** |

---

## Détail des cas

### Podium (P1 / P2 / P3)

Pour chaque position :

- **Exact** : le pilote choisi est à la bonne place dans le résultat officiel.  
  → P1 = 7 pts, P2 = 5 pts, P3 = 3 pts.
- **Sur le podium, mauvaise place** : le pilote choisi finit bien dans le top 3, mais pas à la place pronostiquée.  
  → 1 pt (peu importe la position).
- **Absent du podium** : 0 pt.

### Pole position

- Le pilote choisi signe la pole → **5 pts**.
- Sinon → 0 pt.

### Meilleur tour

- Le pilote choisi réalise le meilleur tour en course → **3 pts**.
- Sinon → 0 pt.

---

## Exemples

### Scénario parfait (23 pts)

| Pick | Résultat officiel | Points |
|---|---|---|
| P1 : Antonelli | P1 : Antonelli ✓ | 7 |
| P2 : Leclerc | P2 : Leclerc ✓ | 5 |
| P3 : Piastri | P3 : Piastri ✓ | 3 |
| Pole : Antonelli | Pole : Antonelli ✓ | 5 |
| Fastest lap : Hamilton | Fastest lap : Hamilton ✓ | 3 |
| **Total** | | **23** |

---

### Scénario intermédiaire (10 pts)

| Pick | Résultat officiel | Points |
|---|---|---|
| P1 : Verstappen | P1 : Norris | 0 |
| P2 : Norris | P2 : Antonelli | Norris est sur podium → 1 |
| P3 : Leclerc | P3 : Verstappen | Leclerc absent → 0 |
| Pole : Leclerc | Pole : Leclerc ✓ | 5 |
| Fastest lap : Hamilton | Fastest lap : Hamilton ✓ | 3 |
| **Total** | | **9** |

---

## Implémentation

Voir `src/lib/domain/scoring.ts` :

```ts
import { calculateScore, SCORING_RULES } from "@/lib/domain/scoring";

const breakdown = calculateScore(prediction, officialResult);
// breakdown.total : 0–23
// breakdown.max   : 23
// breakdown.items : détail par pick
```

---

## Évolutions futures prévues

| # | Idée | Note |
|---|---|---|
| 1 | Bonus semaine parfaite (5 picks exacts) | Pas encore décidé |
| 2 | Bonus pole + victoire même pilote | Fun, à tester |
| 3 | Pénalité prono incomplet (non soumis avant deadline) | À discuter |

Ces bonus ne seront pas ajoutés avant la validation du scoring de base en production.
