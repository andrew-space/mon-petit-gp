import type { Driver, Prediction } from "@/types";

interface PredictionSummaryProps {
  prediction: Prediction;
  drivers: Driver[];
}

function getDriverLabel(drivers: Driver[], driverId: string): string {
  return drivers.find((driver) => driver.id === driverId)?.displayName ?? "—";
}

export function PredictionSummary({ prediction, drivers }: PredictionSummaryProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-4">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">Résumé du prono</h3>
      <div className="mt-3 space-y-2 text-sm">
        <Row label="P1" value={getDriverLabel(drivers, prediction.podium[0])} />
        <Row label="P2" value={getDriverLabel(drivers, prediction.podium[1])} />
        <Row label="P3" value={getDriverLabel(drivers, prediction.podium[2])} />
        <Row label="Pole" value={getDriverLabel(drivers, prediction.poleDriverId)} />
        <Row label="Meilleur tour" value={getDriverLabel(drivers, prediction.fastestLapDriverId)} />
      </div>
    </div>
  );
}

interface RowProps {
  label: string;
  value: string;
}

function Row({ label, value }: RowProps) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
      <span className="text-xs uppercase tracking-[0.12em] text-zinc-400">{label}</span>
      <span className="truncate pl-2 text-right font-semibold text-white">{value}</span>
    </div>
  );
}
