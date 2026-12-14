import React, { useState } from 'react';
import { Sparkles, Calendar, DollarSign, Compass, Heart, Check } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { itineraryService } from '../../services/itinerary';

interface AIItineraryGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripId: string;
  destinationName: string;
  onGenerated: () => void;
}

export const AIItineraryGeneratorModal: React.FC<AIItineraryGeneratorModalProps> = ({
  isOpen,
  onClose,
  tripId,
  destinationName,
  onGenerated,
}) => {
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState(20000);
  const [travelStyle, setTravelStyle] = useState('Adventure');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Nature', 'Food', 'Photography']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [success, setSuccess] = useState(false);

  const interestOptions = [
    'Nature',
    'Food',
    'History',
    'Adventure',
    'Shopping',
    'Photography',
    'Nightlife',
    'Relaxation',
  ];

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      await itineraryService.generateStructuredItinerary(
        tripId,
        destinationName,
        days,
        selectedInterests
      );
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onGenerated();
        onClose();
      }, 1200);
    } catch (err) {
      console.error('Itinerary generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Generate AI Travel Itinerary"
      subtitle={`Smart day-by-day scheduled plan for ${destinationName}`}
      maxWidth="lg"
    >
      <div className="space-y-4 text-xs">
        {/* Days count */}
        <div>
          <label className="block font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Trip Duration (Days)
          </label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5, 7].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDays(d)}
                className={`flex-1 rounded-xl py-2 font-bold text-xs transition-all ${
                  days === d
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {d} {d === 1 ? 'Day' : 'Days'}
              </button>
            ))}
          </div>
        </div>

        {/* Travel Style */}
        <div>
          <label className="block font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Travel Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {['Adventure', 'Cultural', 'Relaxation', 'Luxury', 'Budget', 'Solo Explorer'].map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setTravelStyle(style)}
                className={`rounded-xl py-2 px-2 text-center text-xs font-semibold transition-all ${
                  travelStyle === style
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div>
          <label className="block font-semibold text-slate-700 uppercase tracking-wider mb-1">
            Trip Interests
          </label>
          <div className="flex flex-wrap gap-1.5">
            {interestOptions.map((opt) => {
              const active = selectedInterests.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleInterest(opt)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'bg-brand-500 text-white font-semibold shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-slate-100">
          <Button
            variant="primary"
            className="w-full"
            isLoading={isGenerating}
            onClick={handleGenerate}
            leftIcon={success ? <Check className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
          >
            {success ? 'Itinerary Generated!' : isGenerating ? 'Crafting Daily Plan...' : 'Generate Plan Now'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
