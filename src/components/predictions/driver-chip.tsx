"use client";

import type { Driver, Team } from "@/types";

interface DriverChipProps {
  driver: Driver;
  team?: Team;
  selected: boolean;
  disabled: boolean;
  onSelect: (driverId: string) => void;
}

export function DriverChip({ driver, team, selected, disabled, onSelect }: DriverChipProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(driver.id)}
      disabled={disabled}
      className={`group relative grid min-h-[88px] grid-cols-[6px_1fr_auto] items-center gap-2 overflow-hidden rounded-2xl border px-2.5 py-2 text-left transition ${
        selected
          ? "border-racing bg-racing/12 shadow-[0_0_0_1px_rgba(232,0,29,0.6)]"
          : disabled
            ? "border-white/10 bg-zinc-900/70 opacity-45"
            : "border-white/12 bg-zinc-900/90 hover:border-racing/45"
      }`}
      style={{
        backgroundImage: team ? `linear-gradient(90deg, color-mix(in srgb, ${team.color} 24%, transparent), transparent 64%)` : undefined,
      }}
    >
      <span className="h-full min-h-[56px] rounded-full" style={{ backgroundColor: team?.color ?? "#777" }} aria-hidden />
      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span className="text-base font-black tracking-wide text-white">{driver.code}</span>
          <span className="text-[11px] font-bold text-zinc-400">#{driver.num}</span>
        </span>
        <span className="block truncate text-xs font-semibold text-zinc-200">{driver.lastName}</span>
        <span className="block truncate text-[10px] uppercase tracking-[0.12em] text-zinc-500">{team?.shortName ?? driver.teamName}</span>
      </span>
      {disabled ? (
        <span className="rounded-lg border border-white/10 px-2 py-1 text-[10px] text-zinc-300">Déjà choisi</span>
      ) : null}
    </button>
  );
}
