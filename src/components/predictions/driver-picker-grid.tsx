'use client';

import { Driver, Team } from '@/types/f1';
import { getTeamById } from '@/lib/domain/drivers';

interface DriverPickerGridProps {
  drivers: Driver[];
  selectedDriverIds: string[];
  disabledDriverIds?: string[];
  onSelectDriver: (driverId: string) => void;
  mode?: 'podium' | 'single';
}

export function DriverPickerGrid({
  drivers,
  selectedDriverIds,
  disabledDriverIds = [],
  onSelectDriver,
  mode = 'podium',
}: DriverPickerGridProps) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {drivers.map((driver) => {
          const team = getTeamById(driver.teamId);
          const isSelected = selectedDriverIds.includes(driver.id);
          const isDisabled = disabledDriverIds.includes(driver.id);

          return (
            <button
              key={driver.id}
              onClick={() => {
                if (!isDisabled) {
                  onSelectDriver(driver.id);
                }
              }}
              disabled={isDisabled}
              className={`
                relative p-2 rounded-lg transition-all
                flex flex-col items-center gap-1
                ${
                  isSelected
                    ? 'bg-red-600 border-2 border-red-400 scale-105'
                    : isDisabled
                      ? 'bg-gray-900 border border-gray-700 opacity-50 cursor-not-allowed'
                      : 'bg-gray-800 border border-gray-700 hover:border-red-600 hover:bg-gray-750'
                }
              `}
            >
              {/* Team color dot */}
              {team && (
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: team.color }}
                  title={team.name}
                />
              )}

              {/* Driver number */}
              <div
                className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: team?.color || '#666' }}
              >
                {driver.num}
              </div>

              {/* Driver code or name (responsive) */}
              <div className="text-xs font-bold text-white text-center truncate w-full hidden sm:block">
                {driver.code.toUpperCase()}
              </div>
              <div className="text-xs font-bold text-white text-center truncate w-full sm:hidden">
                {driver.code.charAt(0).toUpperCase()}
              </div>

              {/* Selected indicator */}
              {isSelected && (
                <div className="absolute inset-0 rounded-lg border-2 border-yellow-300 pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
