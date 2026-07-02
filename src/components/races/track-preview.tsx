import { Race } from '@/types/f1';

const TRACK_SVGS: Record<string, string> = {
  bahrain: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 100 Q80 50, 120 60 Q150 70, 160 100 Q150 130, 120 140 Q80 150, 50 100" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  saudiarabia: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 60 L220 70 L230 130 L60 140 Z" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  australia: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 50 Q150 60, 200 100 Q180 150, 100 160 Q60 140, 50 100 Q70 70, 80 50" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  japan: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 60 L200 80 L220 140 L100 150 L80 100 Z" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  china: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M70 80 L180 70 L200 110 L190 150 L80 140 L60 100 Z" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  miami: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 50 Q120 60, 150 80 Q160 110, 140 140 Q100 150, 70 130 Q60 100, 80 50" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  italy: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M60 70 L200 60 L210 100 L200 140 L80 150 L50 100 Z" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
  
  monaco: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 60 L180 70 L190 100 L180 140 L100 130 L90 90 Z" fill="none" stroke="#E8001D" stroke-width="3"/>
  </svg>`,
};

interface TrackPreviewProps {
  race: Race;
  className?: string;
}

export function TrackPreview({ race, className = '' }: TrackPreviewProps) {
  const circuitKey = race.slug.split('-')[0].toLowerCase();
  const svg = TRACK_SVGS[circuitKey];

  if (!svg) {
    return (
      <div className={`flex items-center justify-center bg-gray-800 border border-gray-700 rounded-lg aspect-video ${className}`}>
        <p className="text-xs text-gray-400">{race.circuit}</p>
      </div>
    );
  }

  return (
    <div className={`bg-gray-800 border border-gray-700 rounded-lg aspect-video flex items-center justify-center overflow-hidden ${className}`}>
      <div className="w-full h-full p-4" dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}
