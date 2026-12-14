import React, { useState, useEffect } from 'react';
import { Search, Filter, Compass, MapPin, SlidersHorizontal, Sparkles } from 'lucide-react';
import { DestinationCard } from '../components/travel/DestinationCard';
import { destinationsService } from '../services/destinations';
import { Destination } from '../types';
import { Input } from '../components/ui/Input';

export const Explore: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [maxBudget, setMaxBudget] = useState<number>(200000);
  const [minRating, setMinRating] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Nature', 'Beach', 'Mountains', 'Cultural', 'Adventure', 'City', 'Luxury'];
  const countries = ['All', 'India', 'UAE', 'Singapore', 'Indonesia', 'Japan', 'France', 'United Kingdom', 'Thailand', 'Maldives'];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await destinationsService.getDestinations(
          selectedCategory === 'All' ? undefined : selectedCategory,
          search
        );
        setDestinations(data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [search, selectedCategory]);

  const filtered = destinations.filter((d) => {
    const matchesCountry = selectedCountry === 'All' || d.country.toLowerCase() === selectedCountry.toLowerCase();
    const matchesBudget = d.average_budget <= maxBudget;
    const matchesRating = d.rating >= minRating;
    return matchesCountry && matchesBudget && matchesRating;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          Explore Destinations
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Discover top hand-picked travel destinations across India & the World with AI insights
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1">
            <Input
              placeholder="Search by city, country, or attractions (e.g. Kerala, Tokyo, Paris)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>

          {/* Country selector */}
          <div className="w-full md:w-56">
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              aria-label="Filter by Country"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            >
              {countries.map((c) => (
                <option key={c} value={c}>
                  Country: {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Categories Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/20'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Budget & Rating secondary filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-600">Max Budget:</span>
            <input
              type="range"
              min="10000"
              max="200000"
              step="5000"
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="accent-brand-600 cursor-pointer"
            />
            <span className="font-bold text-slate-900">₹{maxBudget.toLocaleString('en-IN')}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-600">Min Rating:</span>
            {[0, 4.5, 4.8].map((r) => (
              <button
                key={r}
                onClick={() => setMinRating(r)}
                className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                  minRating === r ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {r === 0 ? 'All' : `${r}+ ★`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Destination Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
          <Compass className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <h4 className="text-base font-bold text-slate-800">No matching destinations found</h4>
          <p className="text-xs text-slate-500 mt-1">
            Try adjusting your search criteria, budget, or filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      )}
    </div>
  );
};
