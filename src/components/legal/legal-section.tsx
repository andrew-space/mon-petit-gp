import type { ReactNode } from "react";

import { Card } from "@/components/ui/card";

interface LegalSectionProps {
  title: string;
  children: ReactNode;
}

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <Card className="space-y-2">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <div className="space-y-2 text-sm leading-6 text-zinc-300">{children}</div>
    </Card>
  );
}
