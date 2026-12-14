import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Compass,
  MapPin,
  Calendar,
  DollarSign,
  ShieldCheck,
  ArrowRight,
  Zap,
  TrendingUp,
  Star,
  Layers,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { DestinationCard } from '../components/travel/DestinationCard';
import { fallbackDestinations } from '../services/destinations';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  const examplePrompts = [
    { text: 'Plan a 5-day trip to Japan', dest: 'Tokyo Neon & Tradition' },
    { text: 'Find budget destinations from Chennai', dest: 'Kerala Backwaters & Hills' },
    { text: 'Best places to visit in Kerala', dest: 'Kerala Backwaters & Hills' },
    { text: 'Plan a romantic weekend trip', dest: 'Ooty Queen of Hills' },
  ];

  const popular = fallbackDestinations.slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-slate-900 to-navy-900 py-20 lg:py-28 text-white">
        {/* Background ambient lighting */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-ocean-teal/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-bold text-brand-300 backdrop-blur-md mb-6 animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-brand-400" />
            <span>Next-Gen AI Travel Engineering</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 via-sky-300 to-ocean-teal">AI Travel</span> Companion
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            Plan smarter, explore freely, and make every journey unforgettable.
            Automated itineraries, budget intelligence, and real-time travel advice in one sleek platform.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/signup">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                className="shadow-xl shadow-brand-500/30 font-bold"
              >
                Start Planning Free
              </Button>
            </Link>
            <Link to="/explore">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20 font-bold backdrop-blur-md"
              >
                Explore Destinations
              </Button>
            </Link>
          </div>

          {/* Quick AI Prompts */}
          <div className="mt-12 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              Ask TravelMate AI Anything
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {examplePrompts.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(`/ai-planner?prompt=${encodeURIComponent(item.text)}`)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/15 hover:border-brand-400/50 hover:text-white transition-all backdrop-blur-sm shadow-xs"
                >
                  ✨ &quot;{item.text}&quot;
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why TravelMate Section */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Built for Modern Explorers</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Why TravelMate?</h2>
            <p className="text-slate-600 text-sm mt-2">
              Say goodbye to dozens of confusing spreadsheets, messy bookmarks, and chaotic budgets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 mb-5">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">AI Trip Planning</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Generate personalized multi-day trip itineraries crafted according to your budget, travel companions, and unique interests in seconds.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 mb-5">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Smart Itineraries</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Interactive hourly timelines, checklist milestones, location tracking, and customizable day-by-day travel schedules.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mb-5">
                <DollarSign className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Expense Tracking</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Categorized spending analytics, interactive visual charts, and instant AI budget alerts before you overspend.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 text-purple-600 mb-5">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Destination Discovery</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Comprehensive destination guides with food recommendations, safety precautions, seasonal weather, and top attractions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-18 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Simplicity by Design</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">How It Works</h2>
            <p className="text-slate-600 text-sm mt-2">3 steps from daydream to departure</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white font-black text-xl shadow-md shadow-brand-500/20 mb-4">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900">Tell Us Where You Want to Go</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Select your destination, travel dates, budget preference, and interests like food, hiking, or culture.
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-white font-black text-xl shadow-md shadow-navy-900/20 mb-4">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900">TravelMate Creates Your Plan</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Our AI engine synthesizes a day-by-day itinerary with exact stops, costs, transit options, and food tips.
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white font-black text-xl shadow-md shadow-emerald-600/20 mb-4">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900">Explore & Manage Your Journey</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Check off completed activities, log expenses on the go, and ask your 24/7 AI travel assistant anything.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Featured Getaways</span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Popular Destinations</h2>
              <p className="text-slate-600 text-sm mt-1">Explore trending destinations with estimated budgets & local tips.</p>
            </div>
            <Link to="/explore">
              <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                View All 18 Destinations
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popular.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-navy-950 via-navy-900 to-slate-900 text-white text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Plan Less. Explore More.
          </h2>
          <p className="mt-3 text-slate-300 text-sm max-w-xl mx-auto">
            Join thousands of travelers crafting unforgettable vacations with TravelMate.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/signup">
              <Button variant="primary" size="lg" className="shadow-lg shadow-brand-500/30">
                Get Started Now — It&apos;s Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
