import React from 'react';
import { MapPin, Navigation, Sparkles, Compass } from 'lucide-react';

interface MapViewProps {
  destinationName?: string;
  latitude?: number;
  longitude?: number;
  points?: { title: string; location?: string; category?: string }[];
}

export const MapView: React.FC<MapViewProps> = ({
  destinationName = 'Destination Map',
  latitude = 13.0827,
  longitude = 80.2707,
  points = [],
}) => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 text-white shadow-md">
      {/* Decorative Simulated Interactive Map Canvas */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-gradient-to-br from-slate-900 via-navy-900 to-slate-950 p-6 flex flex-col justify-between">
        {/* Grid lines styling */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />

        {/* Header overlay */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-xl bg-black/40 backdrop-blur-md px-3 py-1.5 border border-white/10">
            <Compass className="h-4 w-4 text-brand-400 animate-spin-slow" />
            <span className="text-xs font-bold tracking-tight text-white">{destinationName}</span>
          </div>

          <div className="text-[11px] font-mono text-slate-400 bg-black/30 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/5">
            {latitude.toFixed(4)}° N, {longitude.toFixed(4)}° E
          </div>
        </div>

        {/* Center Pin animation */}
        <div className="relative z-10 my-auto flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-16 w-16 rounded-full bg-brand-500/20 animate-ping" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg shadow-brand-500/50">
              <MapPin className="h-5 w-5" />
            </div>
          </div>
          <span className="mt-2 rounded-full bg-slate-900/90 px-3 py-0.5 text-xs font-semibold text-brand-300 border border-brand-500/30">
            {destinationName}
          </span>
        </div>

        {/* Points of interest list */}
        <div className="relative z-10 flex flex-wrap gap-2">
          {points.length > 0 ? (
            points.slice(0, 3).map((p, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 rounded-lg bg-white/10 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-slate-200 border border-white/10"
              >
                <Navigation className="h-3 w-3 text-emerald-400" />
                <span className="truncate max-w-[140px]">{p.title}</span>
              </div>
            ))
          ) : (
            <div className="flex items-center gap-1 text-[11px] text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-brand-400" />
              <span>Interactive GPS Navigation & Nearby Waypoints Active</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
