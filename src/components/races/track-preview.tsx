import type { Race } from "@/types";
import { getRaceTrackAsset } from "@/data/tracks";

interface TrackPreviewProps {
  race: Race;
  className?: string;
  variant?: "hero" | "card" | "compact";
}

export function TrackPreview({ race, className = "", variant = "card" }: TrackPreviewProps) {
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
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950/90 ${
        variant === "hero" ? "min-h-[220px]" : variant === "card" ? "min-h-[156px]" : "min-h-[108px]"
      } ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(232,0,29,0.28),transparent_54%)]" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3 text-[10px] uppercase tracking-[0.18em] text-zinc-500">
        <span>Track view</span>
        <span>{track?.label ?? race.circuit}</span>
      </div>
      <svg
        viewBox={viewBox}
        className={`relative h-full w-full ${variant === "compact" ? "p-4" : "p-5 sm:p-6"}`}
        aria-label={`Tracé ${race.circuit}`}
      >
        <path
          d={path}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={path}
          fill="none"
          stroke="#f3f4f6"
          strokeWidth={4.3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={path}
          fill="none"
          stroke="rgba(232,0,29,0.86)"
          strokeWidth={2.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
