import type { ReactNode } from "react";

import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen">
      <MainNav />
      <main className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-6xl flex-col px-4 pb-28 pt-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
