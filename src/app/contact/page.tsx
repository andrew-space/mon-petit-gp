import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { LegalSection } from "@/components/legal/legal-section";
import { Button } from "@/components/ui/button";

const contactEmail = "contact@a-completer.fr";

export default function Page() {
  return (
    <LegalPageShell
      title="Contact"
      description="Canal de contact pour questions, signalements et demandes RGPD."
    >
      <LegalSection title="Nous contacter">
        <p>
          Pour toute question, signalement ou demande relative aux données personnelles : [EMAIL À COMPLÉTER].
        </p>
        <div>
          <a href={`mailto:${contactEmail}`}>
            <Button>Envoyer un email</Button>
          </a>
        </div>
        <p>Réponse sous un délai raisonnable.</p>
      </LegalSection>
    </LegalPageShell>
  );
}
