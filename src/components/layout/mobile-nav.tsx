"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/lib/navigation";

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-zinc-950/95 px-2 pb-3 pt-2 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2">
        {navigationItems.filter((item) => item.href !== "/legacy").slice(0, 6).map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                isActive
                  ? "rounded-2xl border border-racing/50 bg-racing/15 px-3 py-2 text-center text-xs font-semibold text-white"
                  : "rounded-2xl border border-white/5 bg-white/5 px-3 py-2 text-center text-xs font-medium text-zinc-300"
              }
            >
              {item.shortLabel ?? item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
