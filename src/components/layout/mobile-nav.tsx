"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navigationItems } from "@/lib/navigation";

export function MobileNav() {
  const pathname = usePathname();
  const primaryMobileItems = navigationItems.filter((item) =>
    ["/", "/pronostics", "/resultats", "/classement", "/profil"].includes(item.href)
  );

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-zinc-950/95 px-2 pb-2 pt-1.5 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-2xl items-center gap-1 overflow-hidden whitespace-nowrap">
        {primaryMobileItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={
                isActive
                  ? "flex min-w-[64px] flex-1 items-center justify-center gap-1 rounded-xl border border-racing/50 bg-racing/15 px-2 py-2 text-xs font-semibold text-white"
                  : "flex min-w-[64px] flex-1 items-center justify-center gap-1 rounded-xl border border-white/5 bg-white/5 px-2 py-2 text-xs font-medium text-zinc-300"
              }
            >
              <span>{item.mobileIcon}</span>
              <span className="max-[374px]:hidden">{item.mobileLabel ?? item.shortLabel ?? item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
