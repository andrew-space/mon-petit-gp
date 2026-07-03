import Link from "next/link";

const legalLinks = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/confidentialite", label: "Confidentialité" },
  { href: "/cookies", label: "Cookies" },
  { href: "/conditions-utilisation", label: "Conditions d’utilisation" },
  { href: "/contact", label: "Contact" },
] as const;

export function LegalFooter() {
  return (
    <footer className="mt-8 border-t border-white/10 bg-zinc-950/70">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 pb-16 pt-5 sm:px-6 sm:pb-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-racing-glow">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-[11px] leading-relaxed text-zinc-500">
          Mon Petit GP est un projet indépendant, non affilié à Formula 1, FIA, F1, équipes ou pilotes.
        </p>
      </div>
    </footer>
  );
}
