import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, DollarSign, ArrowRight, Sparkles } from 'lucide-react';
import { Trip } from '../../types';

interface TripCardProps {
  trip: Trip;
}

export const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  const statusColors = {
    planning: 'bg-amber-100 text-amber-800 border-amber-200',
    upcoming: 'bg-sky-100 text-sky-800 border-sky-200',
    active: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    completed: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  // Calculate days remaining or duration
  const start = new Date(trip.start_date);
  const end = new Date(trip.end_date);
  const durationDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));
  const daysUntil = Math.ceil((start.getTime() - Date.now()) / (1000 * 3600 * 24));

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-brand-300 transition-all duration-300">
      {/* Cover Image Header */}
      <div className="relative aspect-16/9 w-full overflow-hidden bg-slate-100">
        <img
          src={
            trip.cover_image ||
            'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80'
          }
          alt={trip.title}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-black/20 to-transparent" />

        {/* Status Tag */}
        <div className="absolute top-3 left-3">
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-xs ${
              statusColors[trip.status]
            }`}
          >
            {trip.status}
          </span>
        </div>

        {/* Days badge */}
        <div className="absolute top-3 right-3 rounded-xl bg-black/60 backdrop-blur-md px-2.5 py-1 text-xs font-semibold text-white">
          {daysUntil > 0 ? `In ${daysUntil} days` : trip.status === 'completed' ? 'Finished' : 'Ongoing'}
        </div>

        {/* Title over image */}
        <div className="absolute bottom-3 left-3 right-3 text-white">
          <div className="flex items-center gap-1 text-xs text-slate-300 font-medium">
            <MapPin className="h-3.5 w-3.5 text-brand-300" />
            <span>{trip.destination}</span>
          </div>
          <h3 className="text-base font-bold text-white line-clamp-1 mt-0.5 tracking-tight">
            {trip.title}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 mb-4">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span>{durationDays} Days ({trip.start_date.slice(5)})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-slate-400" />
            <span>{trip.num_travelers} {trip.num_travelers === 1 ? 'Traveler' : 'Travelers'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <DollarSign className="h-4 w-4 text-slate-400" />
            <span className="font-semibold text-slate-900">₹{trip.budget.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-brand-500" />
            <span className="truncate">{trip.travel_style}</span>
          </div>
        </div>

        {/* Tags */}
        {trip.interests && trip.interests.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {trip.interests.slice(0, 3).map((interest, i) => (
              <span
                key={i}
                className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
              >
                {interest}
              </span>
            ))}
          </div>
        )}

        {/* Action Link */}
        <div className="mt-auto pt-2 border-t border-slate-100">
          <Link
            to={`/trips/${trip.id}`}
            className="flex items-center justify-between text-xs font-bold text-brand-600 hover:text-brand-700 group-hover:translate-x-0.5 transition-transform"
          >
            <span>View Itinerary & Expenses</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
