import type { ReactNode } from "react";

interface PagePlaceholderProps {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}

export function PagePlaceholder({ eyebrow, title, description, children }: PagePlaceholderProps) {
  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-white/10 bg-racing-grid px-6 py-8 shadow-panel sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-racing-glow">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300 sm:text-base">{description}</p>
      </div>

      {children}
    </section>
  );
}
