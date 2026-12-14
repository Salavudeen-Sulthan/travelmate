import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Send,
  Compass,
  DollarSign,
  Calendar,
  Plus,
  Bot,
  User,
  Check,
  RefreshCw,
} from 'lucide-react';
import { aiService } from '../services/ai';
import { tripsService } from '../services/trips';
import { AIConversationMessage } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

export const AIPlanner: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [messages, setMessages] = useState<AIConversationMessage[]>([]);
  const [input, setInput] = useState(searchParams.get('prompt') || '');
  const [destination, setDestination] = useState('Kerala Backwaters & Hills');
  const [budget, setBudget] = useState(20000);
  const [durationDays, setDurationDays] = useState(5);
  const [travelStyle, setTravelStyle] = useState(profile?.travel_style || 'Adventure');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(aiService.getLocalMessages());
    const initialPrompt = searchParams.get('prompt');
    if (initialPrompt) {
      handleSend(initialPrompt);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (customPrompt?: string) => {
    const text = customPrompt || input;
    if (!text.trim() || isLoading) return;

    setInput('');
    setIsLoading(true);

    try {
      await aiService.sendMessage(text, {
        destination,
        budget,
        durationDays,
        travelStyle,
        userId: user?.id || 'usr_demo',
      });
      setMessages(aiService.getLocalMessages());
    } catch (err) {
      console.error('AI planner error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTripFromAI = async () => {
    const created = await tripsService.createTrip({
      user_id: user?.id || 'usr_demo',
      title: `${destination} AI Vacation`,
      description: `AI-engineered ${durationDays}-day itinerary for ${destination} with a budget of ₹${budget.toLocaleString('en-IN')}.`,
      origin: profile?.home_city || 'Chennai, India',
      destination,
      start_date: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
      end_date: new Date(Date.now() + 86400000 * (7 + durationDays)).toISOString().split('T')[0],
      budget,
      travel_style: travelStyle,
      num_travelers: 2,
      interests: ['Nature', 'Culture', 'Food'],
      status: 'upcoming',
      cover_image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80',
    });
    navigate(`/trips/${created.id}`);
  };

  const promptSuggestions = [
    'I want to visit Kerala for 5 days with a budget of ₹20,000.',
    'Make day 3 more adventurous with water sports.',
    'Recommend top authentic local dishes and street food spots.',
    'Suggest packing list and budget breakdown for this trip.',
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200 px-3 py-1 text-xs font-bold text-brand-700 uppercase tracking-wider mb-1">
            <Sparkles className="h-3.5 w-3.5 text-brand-600" />
            <span>AI Conversational Planner</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Intelligent Travel Assistant
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Describe your dream vacation, ask questions, or optimize an existing schedule.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={handleCreateTripFromAI}
          leftIcon={<Plus className="h-4 w-4" />}
          className="shadow-md shadow-brand-500/25"
        >
          Turn into Interactive Trip
        </Button>
      </div>

      {/* Main Grid: Left Context Controls, Right Chat Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Context Settings */}
        <div className="lg:col-span-1 space-y-4 rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs text-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Trip Context Parameters
          </h3>

          <div className="space-y-1.5">
            <label className="block font-semibold text-slate-700">Destination</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label className="font-semibold text-slate-700">Budget (₹)</label>
              <span className="font-bold text-brand-600">₹{budget.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="200000"
              step="5000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-brand-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between">
              <label className="font-semibold text-slate-700">Duration</label>
              <span className="font-bold text-slate-900">{durationDays} Days</span>
            </div>
            <input
              type="range"
              min="1"
              max="14"
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full accent-brand-600 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-semibold text-slate-700">Travel Style</label>
            <select
              value={travelStyle}
              onChange={(e) => setTravelStyle(e.target.value as any)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 focus:bg-white"
            >
              <option value="Adventure">Adventure & Outdoors</option>
              <option value="Luxury">Luxury & Comfort</option>
              <option value="Budget">Budget & Backpacking</option>
              <option value="Cultural">Cultural & Heritage</option>
              <option value="Relaxation">Relaxation & Spa</option>
              <option value="Foodie">Food & Street Cuisine</option>
            </select>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <span className="block font-bold text-slate-700 uppercase tracking-wider mb-2 text-[10px]">
              Prompt Templates
            </span>
            <div className="space-y-1.5">
              {promptSuggestions.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(p)}
                  className="w-full text-left rounded-lg bg-slate-50 hover:bg-brand-50 hover:text-brand-700 text-slate-600 p-2 text-[11px] leading-snug transition-colors"
                >
                  ✨ &quot;{p}&quot;
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Chat History & Input */}
        <div className="lg:col-span-3 flex flex-col rounded-3xl bg-white border border-slate-200/80 shadow-sm overflow-hidden h-[620px]">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-xs">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-brand-600 text-white shadow-xs font-medium'
                      : 'bg-white text-slate-800 border border-slate-200/80 shadow-xs'
                  }`}
                >
                  {m.message}
                </div>
                {m.role === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-white">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-3 text-slate-400 text-xs py-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white animate-spin">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span>Crafting custom travel plan & analyzing routes...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3 p-4 bg-white border-t border-slate-100"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. Plan a 5-day budget trip to Kerala or suggest day 2 activities..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            <Button
              type="submit"
              variant="primary"
              disabled={!input.trim() || isLoading}
              rightIcon={<Send className="h-4 w-4" />}
              className="font-bold"
            >
              Ask AI
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
