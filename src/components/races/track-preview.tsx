import type { Race } from "@/types";
import { getRaceTrackAsset } from "@/data/tracks";

interface TrackPreviewProps {
  race: Race;
  className?: string;
  compact?: boolean;
}

export function TrackPreview({ race, className = "", compact = false }: TrackPreviewProps) {
  const track = getRaceTrackAsset(race);
  const path = track?.path ?? race.trackFallback;
  const viewBox = track?.viewBox ?? "0 0 210 180";

  if (!path) {
    return (
      <div
        className={`grid min-h-[88px] place-items-center rounded-2xl border border-white/10 bg-zinc-900/70 text-xs text-zinc-400 ${className}`}
      >
        Tracé indisponible
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/80 ${
        compact ? "min-h-[94px]" : "min-h-[140px]"
      } ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(232,0,29,0.2),transparent_55%)]" />
      <svg viewBox={viewBox} className="relative h-full w-full p-3 sm:p-4" aria-label={`Tracé ${race.circuit}`}>
        <path
          d={path}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={path}
          fill="none"
          stroke="#f3f4f6"
          strokeWidth={3.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={path}
          fill="none"
          stroke="rgba(232,0,29,0.78)"
          strokeWidth={2.3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
