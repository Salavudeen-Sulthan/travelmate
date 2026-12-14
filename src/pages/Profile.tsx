import React, { useState } from 'react';
import { UserCheck, Sparkles, MapPin, DollarSign, Heart, Check, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { TravelStyle, BudgetPreference } from '../types';

export const Profile: React.FC = () => {
  const { profile, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(profile?.full_name || 'Alex Traveler');
  const [homeCity, setHomeCity] = useState(profile?.home_city || 'Chennai, India');
  const [travelStyle, setTravelStyle] = useState<TravelStyle>(profile?.travel_style || 'Adventure');
  const [budgetPref, setBudgetPref] = useState<BudgetPreference>(profile?.budget_preference || 'Moderate');
  const [avatarSeed, setAvatarSeed] = useState(profile?.full_name || 'Alex');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const travelStyles: TravelStyle[] = [
    'Adventure',
    'Luxury',
    'Budget',
    'Backpacking',
    'Family',
    'Romantic',
    'Business',
    'Solo',
  ];

  const budgetOptions: BudgetPreference[] = ['Budget', 'Moderate', 'Luxury'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateProfile({
        full_name: fullName,
        home_city: homeCity,
        travel_style: travelStyle,
        budget_preference: budgetPref,
        avatar_url: `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(avatarSeed)}`,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          User Profile & Preferences
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Customize your travel profile to receive deeply personalized AI recommendations
        </p>
      </div>

      {savedSuccess && (
        <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-bold text-emerald-800 animate-slide-up">
          <Check className="h-4 w-4 text-emerald-600" />
          <span>Profile and travel preferences successfully updated and synced with InsForge!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Avatar & Basic Info Card */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <h3 className="text-base font-bold text-slate-900">Personal Information</h3>

          <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-slate-100">
            <img
              src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(avatarSeed)}`}
              alt="Avatar preview"
              className="h-20 w-20 rounded-full object-cover border-2 border-brand-300 bg-brand-50 p-1 shadow-md"
            />
            <div className="flex-1 text-center sm:text-left space-y-2">
              <span className="text-xs font-bold text-slate-700 block">Avatar Style Seed</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={avatarSeed}
                  onChange={(e) => setAvatarSeed(e.target.value)}
                  placeholder="Enter name or seed to change avatar"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setAvatarSeed(`avatar_${Math.floor(Math.random() * 1000)}`)}
                  className="rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs px-3 py-1.5 transition-colors"
                >
                  Randomize
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <Input
              label="Home City / Base"
              value={homeCity}
              onChange={(e) => setHomeCity(e.target.value)}
              required
            />
          </div>

          <Input
            label="Email Address"
            value={profile?.email || 'alex@travelmate.ai'}
            disabled
            helperText="Authenticated with InsForge Authentication"
          />
        </div>

        {/* Travel Style Selector */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Preferred Travel Style</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Select the travel personality that best describes how you like to explore.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {travelStyles.map((style) => {
              const active = travelStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => setTravelStyle(style)}
                  className={`rounded-2xl p-3.5 text-center font-bold text-xs border transition-all ${
                    active
                      ? 'border-brand-500 bg-brand-50/70 text-brand-700 shadow-sm ring-2 ring-brand-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>
        </div>

        {/* Budget Preference */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Budget Tier Preference</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Defines standard cost limits for AI itinerary planning.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {budgetOptions.map((opt) => {
              const active = budgetPref === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setBudgetPref(opt)}
                  className={`rounded-2xl p-4 text-center font-bold text-xs border transition-all ${
                    active
                      ? 'border-brand-500 bg-brand-50/70 text-brand-700 shadow-sm ring-2 ring-brand-500/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSaving}
            leftIcon={<Save className="h-4 w-4" />}
            className="font-bold shadow-lg shadow-brand-500/30"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
};
