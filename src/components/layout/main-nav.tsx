"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/lib/navigation";

function getNavClasses(isActive: boolean): string {
  return isActive
    ? "rounded-full border border-racing/50 bg-racing/15 px-4 py-2 text-sm font-medium text-white"
    : "rounded-full border border-transparent px-4 py-2 text-sm font-medium text-zinc-300 hover:border-zinc-800 hover:bg-white/5 hover:text-white";
}

export function MainNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 hidden border-b border-white/5 bg-background/85 backdrop-blur md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex flex-col">
          <span className="text-xs uppercase tracking-[0.35em] text-racing-glow">Mon Petit GP</span>
          <span className="text-lg font-semibold text-white">Jeu de pronostics motorsport</span>
        </Link>

        <nav className="flex items-center gap-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link key={item.href} href={item.href} className={getNavClasses(isActive)}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
