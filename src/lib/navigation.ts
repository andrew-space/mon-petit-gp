export interface NavigationItem {
  href: "/" | "/pronostics" | "/classement" | "/ligues" | "/resultats" | "/profil" | "/legacy";
  label: string;
  shortLabel?: string;
  mobileLabel?: string;
  mobileIcon?: string;
}

export const navigationItems: NavigationItem[] = [
  { href: "/", label: "Accueil", shortLabel: "Home", mobileLabel: "Accueil", mobileIcon: "🏁" },
  { href: "/pronostics", label: "Pronostics", shortLabel: "Pronos", mobileLabel: "Prono", mobileIcon: "🎯" },
  { href: "/resultats", label: "Mon prono", shortLabel: "État", mobileLabel: "État", mobileIcon: "✅" },
  { href: "/classement", label: "Classement", shortLabel: "Score", mobileLabel: "Score", mobileIcon: "🏆" },
  { href: "/ligues", label: "Ligues", shortLabel: "Ligues", mobileLabel: "Ligues", mobileIcon: "👥" },
  { href: "/profil", label: "Profil", shortLabel: "Profil", mobileLabel: "Profil", mobileIcon: "👤" },
  { href: "/legacy", label: "Legacy", shortLabel: "Legacy", mobileLabel: "Legacy", mobileIcon: "🧪" }
];
