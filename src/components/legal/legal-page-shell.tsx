import type { ReactNode } from "react";

import { RacingShell } from "@/components/ui/racing-shell";
import { SectionHeader } from "@/components/ui/section-header";

interface LegalPageShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function LegalPageShell({ title, description, children }: LegalPageShellProps) {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-4">
      <RacingShell>
        <SectionHeader eyebrow="Conformité MVP" title={title} description={description} />
        <p className="mt-2 text-xs text-zinc-400">Dernière mise à jour : 03/07/2026</p>
      </RacingShell>
      <div className="space-y-3">{children}</div>
    </div>
  );
}
