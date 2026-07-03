import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  tone?: "default" | "soft" | "accent";
}

const toneClasses: Record<NonNullable<CardProps["tone"]>, string> = {
  default: "border-white/10 bg-card",
  soft: "border-white/10 bg-zinc-900/70",
  accent: "border-racing/35 bg-racing/10",
};

export function Card({ children, className = "", tone = "default" }: CardProps) {
  return (
    <article className={`rounded-3xl border p-5 shadow-panel ${toneClasses[tone]} ${className}`}>
      {children}
    </article>
  );
}
