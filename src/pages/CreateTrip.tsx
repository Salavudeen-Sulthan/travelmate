import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { tripsService } from '../services/trips';
import { destinationsService } from '../services/destinations';
import { Destination } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const CreateTrip: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [step, setStep] = useState(1);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [destinationSearch, setDestinationSearch] = useState('');

  // Form State
  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [origin, setOrigin] = useState('Chennai, India');
  const [startDate, setStartDate] = useState(
    new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 86400000 * 12).toISOString().split('T')[0]
  );
  const [numTravelers, setNumTravelers] = useState(2);
  const [travelStyle, setTravelStyle] = useState('Adventure');
  const [budget, setBudget] = useState(20000);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Nature',
    'Food',
    'Photography',
  ]);
  const [coverImage, setCoverImage] = useState(
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    destinationsService.getDestinations().then(setDestinations);
  }, []);

  const handleSelectDestination = (dest: Destination) => {
    setDestination(dest.name);
    setCoverImage(dest.image_url);
    if (!title) {
      setTitle(`${dest.name} Vacation`);
    }
  };

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleCreate = async () => {
    setIsSubmitting(true);
    try {
      const created = await tripsService.createTrip({
        user_id: user?.id || 'usr_demo',
        title: title || `${destination || 'Dream'} Journey`,
        description: `Personalized ${travelStyle} trip to ${destination} with ${numTravelers} traveler(s).`,
        origin,
        destination: destination || 'Kerala Backwaters & Hills',
        start_date: startDate,
        end_date: endDate,
        budget: Number(budget),
        travel_style: travelStyle,
        num_travelers: Number(numTravelers),
        interests: selectedInterests,
        status: 'upcoming',
        cover_image: coverImage,
      });

      // Confetti celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }

      setTimeout(() => {
        navigate(`/trips/${created.id}`);
      }, 1000);
    } catch (err) {
      console.error('Error creating trip:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredDests = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(destinationSearch.toLowerCase()) ||
      d.city.toLowerCase().includes(destinationSearch.toLowerCase()) ||
      d.country.toLowerCase().includes(destinationSearch.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto py-6 animate-fade-in space-y-8">
      {/* Wizard Progress Bar */}
      <div>
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          <span>Step {step} of 6</span>
          <span>
            {step === 1 && 'Select Destination'}
            {step === 2 && 'Travel Dates & Duration'}
            {step === 3 && 'Party & Travelers'}
            {step === 4 && 'Travel Style'}
            {step === 5 && 'Budget Estimation'}
            {step === 6 && 'Interests & Summary'}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-600 to-ocean-teal transition-all duration-300 rounded-full"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: DESTINATION */}
      {step === 1 && (
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Where would you like to travel?
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Choose from popular curated destinations or type a custom location.
            </p>
          </div>

          <div className="space-y-4">
            <Input
              label="Trip Title"
              placeholder="e.g. Kerala Backwaters & Tea Trails"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <Input
              label="Search or Type Destination"
              placeholder="e.g. Kerala, Goa, Tokyo, Paris..."
              value={destinationSearch || destination}
              onChange={(e) => {
                setDestinationSearch(e.target.value);
                setDestination(e.target.value);
              }}
              leftIcon={<MapPin className="h-4 w-4" />}
            />
          </div>

          {/* Quick Curated Destination Pills */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Curated Recommendations
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-64 overflow-y-auto pr-1">
              {filteredDests.map((d) => {
                const selected = destination === d.name;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => handleSelectDestination(d)}
                    className={`flex items-center gap-2.5 rounded-2xl p-2.5 text-left border transition-all ${
                      selected
                        ? 'border-brand-500 bg-brand-50/70 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <img
                      src={d.image_url}
                      alt={d.name}
                      className="h-10 w-10 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 truncate">{d.city}</p>
                      <p className="text-[11px] text-slate-500 truncate">{d.country}</p>
                    </div>
                    {selected && <Check className="h-4 w-4 text-brand-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: DATES */}
      {step === 2 && (
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              When are you traveling?
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select your departure and return dates for {destination || 'your trip'}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Departure Date"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              leftIcon={<Calendar className="h-4 w-4" />}
            />
            <Input
              label="Return Date"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              leftIcon={<Calendar className="h-4 w-4" />}
            />
          </div>

          <Input
            label="Departure City / Origin"
            placeholder="e.g. Chennai, India"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          />
        </div>
      )}

      {/* STEP 3: NUMBER OF TRAVELERS */}
      {step === 3 && (
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Who is joining the trip?
            </h2>
            <p className="text-xs text-slate-500 mt-1">Select the size of your travel crew.</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Solo Traveler', count: 1, desc: 'Exploring solo' },
              { label: 'Couple / Duo', count: 2, desc: 'Romantic or duo' },
              { label: 'Small Group', count: 4, desc: 'Friends or family' },
              { label: 'Big Group', count: 8, desc: 'Large gathering' },
            ].map((crew) => (
              <button
                key={crew.count}
                type="button"
                onClick={() => setNumTravelers(crew.count)}
                className={`rounded-2xl p-4 text-center border transition-all ${
                  numTravelers === crew.count
                    ? 'border-brand-500 bg-brand-50/70 shadow-md ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <Users className="h-6 w-6 mx-auto mb-2 text-brand-600" />
                <h4 className="text-xs font-bold text-slate-900">{crew.label}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{crew.count} Traveler(s)</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 4: TRAVEL STYLE */}
      {step === 4 && (
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              What is your travel style?
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              We personalize recommendations based on how you like to travel.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { style: 'Adventure', icon: '🧗‍♂️', desc: 'Active treks, safari, outdoors' },
              { style: 'Luxury', icon: '✨', desc: '5-star resorts, private tours' },
              { style: 'Budget', icon: '💰', desc: 'Cost-conscious, hostels, local eats' },
              { style: 'Cultural', icon: '🏛️', desc: 'Temples, museums, heritage walks' },
              { style: 'Relaxation', icon: '🏖️', desc: 'Beach resorts, wellness & spas' },
              { style: 'Foodie', icon: '🍜', desc: 'Street food, culinary tasting tours' },
            ].map((item) => (
              <button
                key={item.style}
                type="button"
                onClick={() => setTravelStyle(item.style)}
                className={`rounded-2xl p-4 text-left border transition-all ${
                  travelStyle === item.style
                    ? 'border-brand-500 bg-brand-50/70 shadow-md ring-2 ring-brand-500/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <span className="text-2xl block mb-2">{item.icon}</span>
                <h4 className="text-xs font-bold text-slate-900">{item.style}</h4>
                <p className="text-[10px] text-slate-500 mt-1 leading-tight">{item.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 5: BUDGET */}
      {step === 5 && (
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              What is your approximate budget?
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              We use this to calibrate hotel, dining, and activity costs.
            </p>
          </div>

          <div className="text-center py-6 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Total Trip Budget
            </span>
            <p className="text-3xl sm:text-4xl font-black text-brand-600 mt-1">
              ₹{Number(budget).toLocaleString('en-IN')}
            </p>
          </div>

          <div className="space-y-2">
            <input
              type="range"
              min="5000"
              max="200000"
              step="2500"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-brand-600 cursor-pointer"
            />
          </div>

          {/* Budget Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[10000, 20000, 35000, 50000, 100000, 150000].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBudget(b)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  budget === b
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                ₹{b.toLocaleString('en-IN')}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 6: INTERESTS & SUMMARY */}
      {step === 6 && (
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Trip Summary & Preferences
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Review your trip details before finalizing.
            </p>
          </div>

          {/* Interests Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
              Select Trip Interests
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                'Food',
                'History',
                'Nature',
                'Adventure',
                'Shopping',
                'Nightlife',
                'Photography',
                'Relaxation',
              ].map((interest) => {
                const active = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary Box */}
          <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200/80 space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 text-sm">Trip Overview</h4>
            <div className="grid grid-cols-2 gap-3 text-slate-600">
              <div>
                <span className="text-slate-400 block text-[11px]">Destination</span>
                <span className="font-bold text-slate-900">{destination || 'Kerala Backwaters & Hills'}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Dates</span>
                <span className="font-bold text-slate-900">{startDate} → {endDate}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Travelers</span>
                <span className="font-bold text-slate-900">{numTravelers} Person(s)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Total Budget</span>
                <span className="font-bold text-brand-600">₹{Number(budget).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between pt-4">
        {step > 1 ? (
          <Button
            variant="outline"
            size="md"
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => setStep(step - 1)}
          >
            Back
          </Button>
        ) : (
          <div />
        )}

        {step < 6 ? (
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="h-4 w-4" />}
            onClick={() => setStep(step + 1)}
          >
            Next Step
          </Button>
        ) : (
          <Button
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            onClick={handleCreate}
            leftIcon={<Sparkles className="h-4 w-4" />}
            className="font-bold shadow-lg shadow-brand-500/30"
          >
            Create My Trip
          </Button>
        )}
      </div>
    </div>
  );
};
