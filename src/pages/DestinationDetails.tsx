import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Star,
  MapPin,
  Calendar,
  DollarSign,
  Utensils,
  Camera,
  ShieldCheck,
  Sparkles,
  Bookmark,
  Plus,
  ArrowLeft,
  Info,
} from 'lucide-react';
import { destinationsService } from '../services/destinations';
import { savedPlacesService } from '../services/savedPlaces';
import { Destination } from '../types';
import { Button } from '../components/ui/Button';
import { MapView } from '../components/travel/MapView';
import { useAuth } from '../context/AuthContext';

export const DestinationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [destination, setDestination] = useState<Destination | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!id) return;
      const data = await destinationsService.getDestinationById(id);
      setDestination(data);
      if (data) {
        setIsSaved(savedPlacesService.isSaved(data.id));
      }
      setLoading(false);
    };
    load();
  }, [id]);

  const handleSaveToggle = async () => {
    if (!destination) return;
    if (!user) {
      navigate('/login');
      return;
    }
    if (isSaved) {
      await savedPlacesService.removeSavedPlace(destination.id);
      setIsSaved(false);
    } else {
      await savedPlacesService.savePlace(user.id || 'usr_demo', destination.id, destination);
      setIsSaved(true);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-400 animate-pulse">
        Loading destination details...
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">Destination Not Found</h2>
        <Button variant="primary" className="mt-4" onClick={() => navigate('/explore')}>
          Back to Explore
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back</span>
      </button>

      {/* Hero Banner Card */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl">
        <div className="relative aspect-21/9 sm:aspect-16/7 w-full overflow-hidden">
          <img
            src={destination.image_url}
            alt={destination.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-black/30" />

          {/* Top Badges */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2">
            <span className="rounded-full bg-slate-900/80 backdrop-blur-md px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
              {destination.category}
            </span>
          </div>

          <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
            <button
              onClick={handleSaveToggle}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold backdrop-blur-md transition-all active:scale-95 ${
                isSaved
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                  : 'bg-white/90 text-slate-800 hover:bg-white'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
              <span>{isSaved ? 'Saved Place' : 'Save to Favorites'}</span>
            </button>
          </div>

          {/* Title & Location Bottom Overlay */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold mb-1">
                <MapPin className="h-4 w-4 text-brand-400" />
                <span>{destination.city}, {destination.country}</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                {destination.name}
              </h1>
            </div>

            <div className="flex items-center gap-1.5 rounded-xl bg-black/50 backdrop-blur-md px-3 py-1.5 text-sm font-bold text-amber-300 border border-amber-400/20 shrink-0">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{destination.rating} / 5.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Fact Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Avg. Total Budget</span>
          <p className="text-lg font-black text-slate-900 mt-1">₹{destination.average_budget.toLocaleString('en-IN')}</p>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Est. Daily Cost</span>
          <p className="text-lg font-black text-emerald-600 mt-1">₹{destination.daily_cost.toLocaleString('en-IN')}</p>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Best Season</span>
          <p className="text-lg font-black text-slate-900 mt-1">{destination.best_time}</p>
        </div>

        <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Experience Type</span>
          <p className="text-lg font-black text-brand-600 mt-1">{destination.category}</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Description & Attractions */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-3">About this Destination</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{destination.description}</p>
          </div>

          {/* Popular Attractions */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Camera className="h-5 w-5 text-purple-600" />
              <span>Must-Visit Attractions</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {destination.popular_attractions?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 rounded-xl bg-purple-50/60 border border-purple-100 p-3 text-xs font-bold text-purple-900"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-200 text-[10px] font-black text-purple-800">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Food Recommendations */}
          <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
              <Utensils className="h-5 w-5 text-emerald-600" />
              <span>Iconic Regional Food & Dining</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {destination.food_recommendations?.map((food, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-emerald-50/60 border border-emerald-100 p-3 text-xs font-semibold text-emerald-900 flex items-center gap-2"
                >
                  <span className="text-base">🍛</span>
                  <span>{food}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map Preview */}
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-3">Location & Coordinates</h3>
            <MapView
              destinationName={destination.name}
              latitude={destination.latitude}
              longitude={destination.longitude}
              points={destination.popular_attractions?.map((a) => ({ title: a }))}
            />
          </div>
        </div>

        {/* Right Column: Tips & Planning CTA */}
        <div className="space-y-6">
          {/* Action Box */}
          <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-ocean-light p-6 text-white shadow-xl space-y-4">
            <h3 className="text-lg font-black tracking-tight">Ready to Visit {destination.city}?</h3>
            <p className="text-xs text-brand-100 leading-relaxed">
              Create a custom multi-day trip or generate an intelligent AI itinerary in seconds.
            </p>
            <Button
              variant="secondary"
              className="w-full font-bold shadow-md shadow-black/20"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => navigate(`/create-trip?destination=${encodeURIComponent(destination.name)}`)}
            >
              Plan a Trip Here
            </Button>
            <Button
              variant="outline"
              className="w-full bg-white/20 text-white border-white/30 hover:bg-white/30 text-xs font-bold"
              leftIcon={<Sparkles className="h-4 w-4 text-amber-300" />}
              onClick={() =>
                navigate(`/ai-planner?prompt=${encodeURIComponent(`Plan a complete vacation to ${destination.name}`)}`)
              }
            >
              Ask AI Travel Assistant
            </Button>
          </div>

          {/* Travel Tips */}
          <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Info className="h-4 w-4 text-brand-600" />
              <span>Pro Travel Tips</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {destination.travel_tips?.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-brand-600 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Safety Precautions */}
          <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Safety & Etiquette</span>
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              {destination.safety_tips?.map((safety, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{safety}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
