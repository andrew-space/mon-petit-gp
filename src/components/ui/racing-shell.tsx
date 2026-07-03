import type { ReactNode } from "react";

interface RacingShellProps {
  children: ReactNode;
  className?: string;
}

export function RacingShell({ children, className = "" }: RacingShellProps) {
  return (
    <section
      className={`overflow-hidden rounded-[1.75rem] border border-white/10 bg-racing-grid p-5 shadow-panel sm:p-6 ${className}`}
    >
      {children}
    </section>
  );
}
