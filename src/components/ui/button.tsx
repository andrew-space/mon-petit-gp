import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "ghost" | "chip";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-racing/70 bg-racing text-white shadow-[0_10px_28px_rgba(220,38,38,0.35)] hover:bg-red-700",
  ghost: "border border-white/15 bg-white/5 text-zinc-100 hover:border-white/25 hover:bg-white/10",
  chip: "border border-white/10 bg-zinc-900 text-zinc-200 hover:border-racing/45 hover:text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-2 text-xs font-semibold",
  md: "px-4 py-2.5 text-sm font-semibold",
  lg: "px-5 py-3 text-sm font-bold",
};

export function Button({
  children,
  className = "",
  variant = "primary",
  size = "md",
  fullWidth = false,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
