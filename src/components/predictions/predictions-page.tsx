import { PredictionsInteractive } from "@/components/predictions/predictions-interactive";
import { PagePlaceholder } from "@/components/layout/page-placeholder";

export function PredictionsPage() {
  return (
    <PagePlaceholder
      eyebrow="Pronostics"
      title="Choisissez vos picks avant le feu rouge."
      description="Sélectionnez vos pilotes pour P1 · P2 · P3 · Pole Position · Meilleur Tour. Vos pronos se verrouillent automatiquement à l'heure de la deadline."
    >
      <PredictionsInteractive />
    </PagePlaceholder>
  );
}
