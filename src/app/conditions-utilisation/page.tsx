import { LegalPageShell } from "@/components/legal/legal-page-shell";
import { LegalSection } from "@/components/legal/legal-section";

export default function Page() {
  return (
    <LegalPageShell
      title="Conditions d’utilisation"
      description="CGU simplifiées pour l’utilisation de Mon Petit GP."
    >
      <LegalSection title="Objet du service">
        <p>
          Mon Petit GP est un jeu de pronostics à vocation de divertissement. Il ne s’agit pas d’un service de pari
          sportif, aucun gain financier n’est associé aux pronostics et les scores ont uniquement une valeur ludique.
        </p>
      </LegalSection>

      <LegalSection title="Accès au service">
        <p>
          Le service est accessible en ligne sous réserve de disponibilité. Certaines fonctionnalités peuvent évoluer
          ou être indisponibles temporairement.
        </p>
      </LegalSection>

      <LegalSection title="Usage autorisé">
        <p>
          L’utilisateur s’engage à ne pas détourner le service, tenter d’altérer les scores, accéder aux données
          d’autres utilisateurs ou perturber le fonctionnement de l’application.
        </p>
      </LegalSection>

      <LegalSection title="Pronostics et scores">
        <p>
          Les pronostics et scores affichés reposent sur des règles de calcul internes au jeu et sont fournis à titre
          indicatif dans un cadre ludique.
        </p>
      </LegalSection>

      <LegalSection title="Comptes bientôt">
        <p>
          La version actuelle fonctionne principalement en mode local. Les comptes utilisateurs seront ajoutés dans une
          version ultérieure.
        </p>
      </LegalSection>

      <LegalSection title="Monétisation future">
        <p>
          Mon Petit GP pourra intégrer à l’avenir des fonctionnalités de monétisation (par exemple publicité display
          ou options cosmétiques), dans le respect des obligations légales applicables.
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          Les éléments du service (code, interface, contenus originaux) sont protégés par les droits de propriété
          intellectuelle.
        </p>
      </LegalSection>

      <LegalSection title="Non-affiliation">
        <p>
          Mon Petit GP est un projet indépendant et n’est pas affilié à Formula 1, FIA, F1, équipes, pilotes ou
          organisateurs.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilité">
        <p>
          L’éditeur ne garantit pas l’absence totale d’erreurs et ne saurait être tenu responsable d’éventuels
          dommages indirects liés à l’usage du service.
        </p>
      </LegalSection>

      <LegalSection title="Modification du service">
        <p>
          Les présentes conditions et les fonctionnalités du service peuvent être modifiées à tout moment pour répondre
          aux évolutions techniques, produit ou légales.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
