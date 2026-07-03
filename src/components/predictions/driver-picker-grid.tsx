"use client";

import type { Driver, Team } from "@/types";
import { DriverChip } from "@/components/predictions/driver-chip";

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

export function DriverPickerGrid({
  drivers,
  teams,
  selectedDriverIds,
  disabledDriverIds = [],
  onSelectDriver,
}: DriverPickerGridProps) {
  return (
    <div className="min-w-0">
      <div className="grid grid-cols-2 gap-2.5 md:[grid-template-columns:repeat(auto-fit,minmax(156px,1fr))]">
        {drivers.map((driver) => {
          const team = getTeam(teams, driver.teamId);
          const selected = selectedDriverIds.includes(driver.id);
          const disabled = disabledDriverIds.includes(driver.id);

          return (
            <DriverChip
              key={driver.id}
              driver={driver}
              team={team}
              selected={selected}
              disabled={disabled}
              onSelect={onSelectDriver}
            />
          );
        })}
      </div>
    </div>
  );
}
