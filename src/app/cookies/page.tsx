import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { LegalSection } from "@/components/legal/legal-section";

export default function Page() {
  return (
    <LegalPageShell
      title="Politique cookies et stockage local"
      description="Informations cookies MVP pour Mon Petit GP."
    >
      <LegalSection title="Qu’est-ce qu’un cookie ?">
        <p>
          Un cookie est un petit fichier stocké sur votre terminal pour permettre le fonctionnement du service,
          mesurer l’audience ou personnaliser l’expérience.
        </p>
      </LegalSection>

      <LegalSection title="Cookies nécessaires">
        <p>
          Les cookies strictement nécessaires peuvent être utilisés pour assurer le bon fonctionnement technique de
          l’application.
        </p>
      </LegalSection>

      <LegalSection title="localStorage">
        <p>
          En version alpha, Mon Petit GP utilise principalement le stockage local du navigateur pour conserver les
          pronostics et préférences de l’utilisateur. Aucun cookie publicitaire n’est déposé tant que la monétisation
          display n’est pas activée.
        </p>
      </LegalSection>

      <LegalSection title="Mesure d’audience">
        <p>
          Aucun outil de mesure d’audience avancé n’est activé dans cette version MVP, sauf évolution ultérieure
          explicitée dans cette page.
        </p>
      </LegalSection>

      <LegalSection title="Publicité future">
        <p>
          Des technologies publicitaires pourront être ajoutées plus tard. Le cadre d’information et de consentement
          sera alors mis à jour.
        </p>
      </LegalSection>

      <LegalSection title="Gestion du consentement">
        <p>
          Si des outils de mesure d’audience, de publicité ou de personnalisation sont ajoutés ultérieurement, un
          mécanisme de consentement sera mis en place lorsque la réglementation l’exige.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
