import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { LegalSection } from "@/components/legal/legal-section";

export default function Page() {
  return (
    <LegalPageShell
      title="Mentions légales"
      description="Informations légales minimales de Mon Petit GP à compléter avant production."
    >
      <LegalSection title="Éditeur du site">
        <p>Le site Mon Petit GP est édité par [NOM / STRUCTURE À COMPLÉTER], situé à [ADRESSE À COMPLÉTER].</p>
        <p>
          Conformément à la réglementation applicable, certaines informations personnelles de l’éditeur peuvent être
          communiquées à l’hébergeur et aux autorités compétentes sur demande légale.
        </p>
      </LegalSection>

      <LegalSection title="Responsable de publication">
        <p>[NOM DU RESPONSABLE DE PUBLICATION À COMPLÉTER].</p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Pour toute question, vous pouvez nous contacter à : [EMAIL À COMPLÉTER].</p>
      </LegalSection>

      <LegalSection title="Hébergeur">
        <p>Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          Les contenus, interfaces, textes, éléments graphiques et composants créés pour Mon Petit GP sont protégés
          par le droit de la propriété intellectuelle. Toute reproduction non autorisée est interdite.
        </p>
      </LegalSection>

      <LegalSection title="Limitation de responsabilité">
        <p>
          Mon Petit GP est fourni en l’état. L’éditeur ne peut être tenu responsable d’une indisponibilité temporaire
          du service, d’erreurs de contenu ou d’un usage détourné par un utilisateur.
        </p>
      </LegalSection>

      <LegalSection title="Signalement d’un contenu">
        <p>
          Pour signaler un contenu ou un comportement problématique, contactez : [EMAIL À COMPLÉTER], en précisant
          l’URL concernée et le motif du signalement.
        </p>
      </LegalSection>

      <LegalSection title="Projet indépendant / non-affiliation">
        <p>
          Mon Petit GP est un projet indépendant de jeu de pronostics entre amis. Il n’est pas affilié, associé,
          sponsorisé ou approuvé par Formula 1, FIA, F1, les équipes, les pilotes ou les organisateurs de Grands
          Prix. Les marques citées appartiennent à leurs titulaires respectifs.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
