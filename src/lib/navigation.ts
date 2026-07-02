export interface NavigationItem {
  href: "/" | "/pronostics" | "/classement" | "/ligues" | "/resultats" | "/profil" | "/legacy";
  label: string;
  shortLabel?: string;
}

export const navigationItems: NavigationItem[] = [
  { href: "/", label: "Accueil", shortLabel: "Home" },
  { href: "/pronostics", label: "Pronostics", shortLabel: "Pronos" },
  { href: "/classement", label: "Classement", shortLabel: "Classement" },
  { href: "/ligues", label: "Ligues", shortLabel: "Ligues" },
  { href: "/resultats", label: "Résultats", shortLabel: "Résultats" },
  { href: "/profil", label: "Profil", shortLabel: "Profil" },
  { href: "/legacy", label: "Legacy", shortLabel: "Legacy" }
];
