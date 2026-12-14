import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Compass,
  MapPin,
  Calendar,
  DollarSign,
  Plus,
  Receipt,
  Bookmark,
  ArrowRight,
  TrendingUp,
  Award,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { tripsService } from '../services/trips';
import { destinationsService } from '../services/destinations';
import { Trip, TripStats, Destination } from '../types';
import { Button } from '../components/ui/Button';
import { TripCard } from '../components/travel/TripCard';

export const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [stats, setStats] = useState<TripStats>({
    totalTrips: 0,
    upcomingTrips: 0,
    completedTrips: 0,
    totalSpent: 0,
    placesVisited: 0,
  });
  const [recommendation, setRecommendation] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const userTrips = await tripsService.getTrips(user?.id);
        setTrips(userTrips);

        const s = await tripsService.getStats(user?.id);
        setStats(s);

        const allDests = await destinationsService.getDestinations();
        if (allDests.length > 0) {
          // Recommend destination matching travel style
          const matched = allDests.find(
            (d) => d.category.toLowerCase() === (profile?.travel_style || 'adventure').toLowerCase()
          ) || allDests[0];
          setRecommendation(matched);
        }
      } catch (err) {
        console.error('Error loading dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, [user, profile]);

  const upcomingTrip = trips.find((t) => t.status === 'upcoming' || t.status === 'planning') || trips[0];

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            {greeting()}, {profile?.full_name?.split(' ')[0] || 'Traveler'} 👋
          </h1>
          <p className="text-sm text-slate-500 mt-1">Ready for your next adventure?</p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/ai-planner')}
            leftIcon={<Sparkles className="h-4 w-4 text-brand-600" />}
          >
            AI Planner
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/create-trip')}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Plan a Trip
          </Button>
        </div>
      </div>

      {/* Hero Upcoming Trip Highlight Banner */}
      {upcomingTrip && (
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy-950 via-slate-900 to-navy-900 p-6 sm:p-8 text-white shadow-xl">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-500/20 px-3 py-1 text-xs font-bold text-brand-300 border border-brand-400/30">
                <Calendar className="h-3.5 w-3.5" />
                <span>Next Upcoming Adventure</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {upcomingTrip.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-brand-400" />
                  {upcomingTrip.destination}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="h-3.5 w-3.5 text-emerald-400" />
                  Budget: ₹{upcomingTrip.budget.toLocaleString('en-IN')}
                </span>
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  {upcomingTrip.travel_style}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link to={`/trips/${upcomingTrip.id}`}>
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  className="shadow-lg shadow-brand-500/30 font-bold"
                >
                  Manage Itinerary & Expenses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Quick Action Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <button
            onClick={() => navigate('/create-trip')}
            className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs hover:border-brand-300 hover:shadow-md transition-all text-center group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:scale-110 transition-transform">
              <Plus className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Plan a Trip</span>
          </button>

          <button
            onClick={() => navigate('/explore')}
            className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs hover:border-brand-300 hover:shadow-md transition-all text-center group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 group-hover:scale-110 transition-transform">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Explore</span>
          </button>

          <button
            onClick={() => navigate('/ai-planner')}
            className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs hover:border-brand-300 hover:shadow-md transition-all text-center group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600 group-hover:scale-110 transition-transform">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">AI Planner</span>
          </button>

          <button
            onClick={() => navigate('/expenses')}
            className="flex flex-col items-center gap-2 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs hover:border-brand-300 hover:shadow-md transition-all text-center group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform">
              <Receipt className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Add Expense</span>
          </button>

          <button
            onClick={() => navigate('/saved-places')}
            className="col-span-2 sm:col-span-1 flex flex-col items-center gap-2 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs hover:border-brand-300 hover:shadow-md transition-all text-center group"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-600 group-hover:scale-110 transition-transform">
              <Bookmark className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold text-slate-800">Saved Places</span>
          </button>
        </div>
      </div>

      {/* Travel Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Total Trips</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{stats.totalTrips}</p>
          <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1 mt-1">
            <TrendingUp className="h-3 w-3" /> All planned journeys
          </span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Upcoming Trips</span>
          <p className="text-2xl font-black text-brand-600 mt-1">{stats.upcomingTrips}</p>
          <span className="text-[11px] font-medium text-slate-500 mt-1">Scheduled next</span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Places Visited</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{stats.placesVisited}</p>
          <span className="text-[11px] font-medium text-purple-600 flex items-center gap-1 mt-1">
            <Award className="h-3 w-3" /> Global footprint
          </span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Total Travel Spending</span>
          <p className="text-2xl font-black text-slate-900 mt-1">
            ₹{stats.totalSpent.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] font-medium text-slate-500 mt-1">Budget recorded</span>
        </div>
      </div>

      {/* AI Recommendation Banner */}
      {recommendation && (
        <div className="rounded-3xl border border-brand-200 bg-gradient-to-r from-brand-50 via-sky-50 to-white p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={recommendation.image_url}
              alt={recommendation.name}
              className="h-20 w-20 rounded-2xl object-cover shadow-sm"
            />
            <div>
              <div className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-0.5 text-[10px] font-bold text-brand-700 uppercase tracking-wider mb-1">
                <Sparkles className="h-3 w-3 text-brand-600" />
                Personalized Recommendation
              </div>
              <h4 className="text-base font-bold text-slate-900">
                Based on your {profile?.travel_style || 'Adventure'} style, you might love {recommendation.name}!
              </h4>
              <p className="text-xs text-slate-600 mt-0.5 line-clamp-1">
                {recommendation.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
            <Link to={`/destination/${recommendation.id}`} className="w-full md:w-auto">
              <Button variant="primary" size="sm" className="w-full">
                View Destination
              </Button>
            </Link>
          </div>
        </div>
      )}

      {/* Recent Trips Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Recent & Planned Trips</h3>
            <p className="text-xs text-slate-500">Manage all your travel itineraries and budgets</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/create-trip')}
            leftIcon={<Plus className="h-4 w-4" />}
          >
            Create New
          </Button>
        </div>

        {trips.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
            <Compass className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <h4 className="text-base font-bold text-slate-800">No trips planned yet</h4>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Start planning your first vacation with our AI trip wizard.
            </p>
            <Button variant="primary" size="sm" onClick={() => navigate('/create-trip')}>
              Plan Your First Trip
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
