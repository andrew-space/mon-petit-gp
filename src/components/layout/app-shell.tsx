import type { ReactNode } from "react";

import { LegalFooter } from "@/components/layout/legal-footer";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen overflow-x-clip">
      <MainNav />
      <main className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-6xl flex-col px-4 pb-32 pt-6 sm:px-6 sm:pb-24 sm:pt-8 lg:px-8">
        {children}
      </main>
      <LegalFooter />
      <MobileNav />
    </div>
  );
}
