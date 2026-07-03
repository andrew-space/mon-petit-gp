import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { LegalSection } from "@/components/legal/legal-section";

export default function Page() {
  return (
    <LegalPageShell
      title="Politique de confidentialité"
      description="Version MVP de la politique de confidentialité (alpha locale)."
    >
      <LegalSection title="Responsable du traitement">
        <p>[NOM / STRUCTURE À COMPLÉTER] agit en qualité de responsable du traitement des données de Mon Petit GP.</p>
      </LegalSection>

      <LegalSection title="Données collectées actuellement">
        <p>
          En version alpha locale, les pronostics peuvent être stockés dans le navigateur de l’utilisateur via
          localStorage. Ces données ne sont pas transmises à un serveur tant que la synchronisation Supabase n’est pas
          activée.
        </p>
      </LegalSection>

      <LegalSection title="Données collectées plus tard">
        <p>
          Lorsque les comptes seront activés, nous pourrons traiter les données suivantes : email, pseudo, identifiant
          utilisateur, ligues rejointes, pronostics, scores, préférences de profil et skins.
        </p>
      </LegalSection>

      <LegalSection title="Finalités">
        <p>
          Les données sont traitées pour fournir le service de pronostics, afficher les classements, gérer les ligues
          et améliorer l’expérience utilisateur.
        </p>
      </LegalSection>

      <LegalSection title="Base légale">
        <p>
          Les traitements reposent selon les cas sur l’exécution du service, l’intérêt légitime et, si nécessaire,
          le consentement de l’utilisateur.
        </p>
      </LegalSection>

      <LegalSection title="Durée de conservation">
        <p>
          Les durées de conservation seront définies par catégorie de données lors de l’activation des comptes et
          précisées dans une version mise à jour de cette politique.
        </p>
      </LegalSection>

      <LegalSection title="Destinataires">
        <p>
          Les données sont destinées uniquement à l’exploitation de Mon Petit GP et à ses sous-traitants techniques,
          dans la limite nécessaire au fonctionnement du service.
        </p>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>Le site est hébergé sur Vercel. Des fournisseurs complémentaires pourront être ajoutés à l’avenir.</p>
      </LegalSection>

      <LegalSection title="Droits des utilisateurs">
        <p>
          Conformément au RGPD, vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation,
          d’opposition et de portabilité lorsque ces droits sont applicables. Vous pouvez exercer ces droits à
          l’adresse : [EMAIL À COMPLÉTER].
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Pour toute demande relative à la confidentialité : [EMAIL À COMPLÉTER].</p>
      </LegalSection>

      <LegalSection title="Mise à jour">
        <p>Cette politique pourra être mise à jour lors des évolutions fonctionnelles du service.</p>
      </LegalSection>
    </LegalPageShell>
  );
}
