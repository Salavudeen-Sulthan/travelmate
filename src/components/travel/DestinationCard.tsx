import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, Bookmark, Sparkles, Plus } from 'lucide-react';
import { Destination } from '../../types';
import { savedPlacesService } from '../../services/savedPlaces';
import { useAuth } from '../../context/AuthContext';

interface DestinationCardProps {
  destination: Destination;
  onSaveToggle?: (saved: boolean) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onSaveToggle }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = React.useState(savedPlacesService.isSaved(destination.id));

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    if (isSaved) {
      await savedPlacesService.removeSavedPlace(destination.id);
      setIsSaved(false);
      onSaveToggle?.(false);
    } else {
      await savedPlacesService.savePlace(user.id || 'usr_demo', destination.id, destination);
      setIsSaved(true);
      onSaveToggle?.(true);
    }
  };

  const handlePlanTrip = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/create-trip?destination=${encodeURIComponent(destination.name)}`);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-brand-300/80 transition-all duration-300">
      {/* Cover Image */}
      <Link to={`/destination/${destination.id}`} className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
        <img
          src={destination.image_url}
          alt={destination.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

        {/* Category & Rating Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-white uppercase tracking-wider">
            {destination.category}
          </span>
        </div>

        <button
          onClick={handleSave}
          className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md transition-transform active:scale-90 ${
            isSaved
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
              : 'bg-white/80 text-slate-700 hover:bg-white hover:text-rose-500'
          }`}
          title={isSaved ? 'Remove from Saved' : 'Save Place'}
        >
          <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        {/* Bottom overlay info */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <div>
            <div className="flex items-center gap-1 text-xs font-medium text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-brand-300" />
              <span>{destination.city}, {destination.country}</span>
            </div>
            <h3 className="text-base font-bold tracking-tight text-white line-clamp-1 mt-0.5">
              {destination.name}
            </h3>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-black/40 backdrop-blur-xs px-2 py-0.5 text-xs font-bold text-amber-300">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{destination.rating}</span>
          </div>
        </div>
      </Link>

      {/* Details & Actions */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {destination.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
          <div>
            <span className="text-slate-400 text-[11px] block">Avg. Budget</span>
            <span className="font-bold text-slate-900">₹{destination.average_budget.toLocaleString('en-IN')}</span>
          </div>
          <div>
            <span className="text-slate-400 text-[11px] block">Best Season</span>
            <span className="font-semibold text-slate-700">{destination.best_time}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center gap-2">
          <Link
            to={`/destination/${destination.id}`}
            className="flex-1 text-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs py-2 px-3 transition-colors"
          >
            Details
          </Link>
          <button
            onClick={handlePlanTrip}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs py-2 px-3.5 shadow-xs shadow-brand-500/20 transition-all active:scale-95"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Plan Trip</span>
          </button>
        </div>
      </div>
    </div>
  );
};
