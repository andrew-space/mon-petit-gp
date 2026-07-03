interface PredictionTargetCardProps {
  label: string;
  value: string;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
}

export function PredictionTargetCard({
  label,
  value,
  active,
  disabled = false,
  onClick,
}: PredictionTargetCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`min-w-[112px] rounded-2xl border px-3 py-2 text-left transition-colors ${
        active
          ? "border-racing bg-racing/15 text-white"
          : "border-white/10 bg-zinc-900/80 text-zinc-300 hover:border-racing/45"
      } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
    >
      <p className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em]">{label}</p>
      <p className="mt-1 truncate text-sm font-bold">{value || "Non sélectionné"}</p>
    </button>
  );
}
