"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/lib/navigation";

function getNavClasses(isActive: boolean): string {
  return isActive
    ? "rounded-full border border-racing/60 bg-racing/15 px-4 py-2 text-sm font-semibold text-white"
    : "rounded-full border border-transparent px-4 py-2 text-sm font-medium text-zinc-300 hover:border-white/15 hover:bg-white/5 hover:text-white";
}

export function MainNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 hidden border-b border-white/10 bg-zinc-950/90 backdrop-blur md:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-racing/40 bg-racing/15 text-xs font-black text-white">
            GP
          </span>
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-white">Mon Petit GP</span>
        </Link>

        <nav className="flex items-center gap-2">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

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
