"use client";

import type { Driver, Team } from "@/types";

interface DriverPickerGridProps {
  drivers: Driver[];
  teams: Team[];
  selectedDriverIds: string[];
  disabledDriverIds?: string[];
  onSelectDriver: (driverId: string) => void;
  mode?: "podium" | "single";
}

function getTeam(teams: Team[], teamId: string): Team | undefined {
  return teams.find((team) => team.id === teamId);
}

function getDriverOdd(driver: Driver): string {
  const baseline = Math.max(1.2, 8 - driver.driverPointsSeason / 30);
  return baseline.toFixed(1);
}

export function DriverPickerGrid({
  drivers,
  teams,
  selectedDriverIds,
  disabledDriverIds = [],
  onSelectDriver,
}: DriverPickerGridProps) {
  return (
    <div className="min-w-0">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {drivers.map((driver) => {
          const team = getTeam(teams, driver.teamId);
          const selected = selectedDriverIds.includes(driver.id);
          const disabled = disabledDriverIds.includes(driver.id);
          const odd = getDriverOdd(driver);

          return (
            <button
              key={driver.id}
              type="button"
              onClick={() => onSelectDriver(driver.id)}
              disabled={disabled}
              className={`grid min-h-[86px] grid-cols-[6px_1fr_auto] items-center gap-2 overflow-hidden rounded-2xl border p-2 text-left transition-all ${
                selected
                  ? "border-racing bg-racing/12 shadow-[0_0_0_1px_rgba(232,0,29,0.45)]"
                  : disabled
                    ? "border-white/10 bg-zinc-900/70 opacity-40"
                    : "border-white/12 bg-zinc-900/90 hover:border-racing/45"
              }`}
              style={{
                backgroundImage: team
                  ? `linear-gradient(90deg, color-mix(in srgb, ${team.color} 16%, transparent), transparent 58%)`
                  : undefined,
              }}
            >
              <span
                className="h-full min-h-[58px] rounded-full"
                style={{ backgroundColor: team?.color ?? "#666666" }}
                aria-hidden
              />

              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-black tracking-wide text-white">{driver.code}</span>
                  <span className="text-[11px] font-bold text-zinc-400">#{driver.num}</span>
                </span>
                <span className="block truncate text-xs font-semibold text-zinc-200">{driver.lastName}</span>
                <span className="block truncate text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                  {team?.shortName ?? driver.teamName}
                </span>
              </span>

              <span className="rounded-xl border border-amber-400/40 bg-amber-400/10 px-2 py-1 text-center text-[10px] font-bold text-amber-300">
                <span className="block leading-none text-[8px] uppercase tracking-[0.13em] text-amber-200/75">Cote</span>
                <span>{odd}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
