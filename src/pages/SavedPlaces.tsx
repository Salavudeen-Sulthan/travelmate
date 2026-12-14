import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, MapPin, Star, Trash2, Plus, Compass } from 'lucide-react';
import { savedPlacesService } from '../services/savedPlaces';
import { SavedPlace } from '../types';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export const SavedPlaces: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [savedPlaces, setSavedPlaces] = useState<SavedPlace[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = async () => {
    setLoading(true);
    try {
      const places = await savedPlacesService.getSavedPlaces(user?.id);
      setSavedPlaces(places);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSaved();
  }, [user]);

  const handleRemove = async (destinationId: string) => {
    await savedPlacesService.removeSavedPlace(destinationId);
    loadSaved();
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Saved Places & Wishlist
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Bookmarked travel spots, notes, and dream vacation ideas
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<Compass className="h-4 w-4" />}
          onClick={() => navigate('/explore')}
        >
          Explore More Places
        </Button>
      </div>

      {savedPlaces.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-16 text-center">
          <Bookmark className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800">No saved destinations yet</h3>
          <p className="text-xs text-slate-500 mt-1 mb-6 max-w-md mx-auto">
            Browse our curated 18 world-class destinations and click the bookmark icon to save your favorites!
          </p>
          <Button variant="primary" onClick={() => navigate('/explore')}>
            Discover Destinations
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedPlaces.map((sp) => {
            const d = sp.destination;
            if (!d) return null;
            return (
              <div
                key={sp.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100">
                  <img
                    src={d.image_url}
                    alt={d.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <button
                    onClick={() => handleRemove(d.id)}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-rose-600 hover:bg-rose-500 hover:text-white transition-all shadow-md active:scale-90"
                    title="Remove from saved"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="flex items-center gap-1 text-xs text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-brand-300" />
                      <span>{d.city}, {d.country}</span>
                    </div>
                    <h3 className="text-base font-bold text-white line-clamp-1">{d.name}</h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  {sp.notes && (
                    <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-2.5 text-xs text-amber-900 mb-3">
                      <span className="font-bold block text-[10px] uppercase text-amber-700">My Notes:</span>
                      <p className="mt-0.5">{sp.notes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-slate-600 mb-4 pt-2 border-t border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Avg. Budget</span>
                      <span className="font-bold text-slate-900">₹{d.average_budget.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex items-center gap-1 font-bold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      <span>{d.rating}</span>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center gap-2">
                    <Link
                      to={`/destination/${d.id}`}
                      className="flex-1 text-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs py-2 px-3 transition-colors"
                    >
                      Details
                    </Link>
                    <button
                      onClick={() => navigate(`/create-trip?destination=${encodeURIComponent(d.name)}`)}
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs py-2 px-3.5 shadow-xs shadow-brand-500/20 transition-all active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Plan Trip</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
