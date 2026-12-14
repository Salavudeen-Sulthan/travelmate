import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  MapPin,
  DollarSign,
  Utensils,
  Camera,
  Hotel,
  Bus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Plus,
} from 'lucide-react';
import { ItineraryItem, ActivityCategory } from '../../types';
import { Button } from '../ui/Button';

interface ItineraryDayViewProps {
  dayNumber: number;
  items: ItineraryItem[];
  onToggleComplete: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
  onAddItem: (dayNumber: number) => void;
}

export const ItineraryDayView: React.FC<ItineraryDayViewProps> = ({
  dayNumber,
  items,
  onToggleComplete,
  onDeleteItem,
  onAddItem,
}) => {
  const getCategoryIcon = (cat: ActivityCategory) => {
    switch (cat) {
      case 'food':
        return <Utensils className="h-4 w-4 text-emerald-500" />;
      case 'attraction':
        return <Camera className="h-4 w-4 text-purple-500" />;
      case 'hotel':
        return <Hotel className="h-4 w-4 text-sky-500" />;
      case 'transport':
        return <Bus className="h-4 w-4 text-amber-500" />;
      case 'shopping':
        return <ShoppingBag className="h-4 w-4 text-pink-500" />;
      default:
        return <Sparkles className="h-4 w-4 text-brand-500" />;
    }
  };

  const completedCount = items.filter((i) => i.completed).length;
  const dayTotalCost = items.reduce((acc, i) => acc + (Number(i.estimated_cost) || 0), 0);

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs mb-6">
      {/* Day Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white font-extrabold text-base shadow-sm shadow-brand-500/25">
            D{dayNumber}
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900">Day {dayNumber} Plan</h4>
            <p className="text-xs text-slate-500">
              {completedCount} of {items.length} activities completed
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-xl">
            Est. Cost: <span className="text-brand-600 font-bold">₹{dayTotalCost.toLocaleString('en-IN')}</span>
          </span>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Plus className="h-3.5 w-3.5" />}
            onClick={() => onAddItem(dayNumber)}
          >
            Add Activity
          </Button>
        </div>
      </div>

      {/* Activities Timeline */}
      {items.length === 0 ? (
        <div className="text-center py-8 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <Sparkles className="h-8 w-8 text-slate-300 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-600">No activities planned for Day {dayNumber} yet</p>
          <p className="text-xs text-slate-400 mt-1 mb-3">Add your first stop or let TravelMate AI auto-generate it!</p>
          <Button variant="primary" size="sm" onClick={() => onAddItem(dayNumber)}>
            Add Custom Stop
          </Button>
        </div>
      ) : (
        <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {items.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-xl border p-4 transition-all duration-200 ${
                item.completed
                  ? 'border-emerald-200 bg-emerald-50/40 text-slate-600'
                  : 'border-slate-200/80 bg-white hover:border-brand-300 hover:shadow-sm'
              }`}
            >
              {/* Timeline marker */}
              <button
                onClick={() => onToggleComplete(item.id)}
                className={`absolute -left-6 top-4 -translate-x-1/2 rounded-full bg-white p-0.5 transition-transform active:scale-90 ${
                  item.completed ? 'text-emerald-500' : 'text-slate-300 hover:text-brand-500'
                }`}
                title={item.completed ? 'Mark incomplete' : 'Mark completed'}
              >
                {item.completed ? (
                  <CheckCircle2 className="h-5 w-5 fill-emerald-100" />
                ) : (
                  <Circle className="h-5 w-5" />
                )}
              </button>

              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                      <Clock className="h-3 w-3 text-slate-400" />
                      {item.time}
                    </span>
                    <span className="flex items-center gap-1 text-xs capitalize text-slate-500">
                      {getCategoryIcon(item.category)}
                      {item.category}
                    </span>
                    {item.duration && (
                      <span className="text-[11px] text-slate-400">({item.duration})</span>
                    )}
                  </div>

                  <h5
                    className={`text-sm font-bold tracking-tight ${
                      item.completed ? 'line-through text-slate-500' : 'text-slate-900'
                    }`}
                  >
                    {item.title}
                  </h5>

                  {item.description && (
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.description}</p>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    {item.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-brand-500" />
                        {item.location}
                      </span>
                    )}
                    {item.estimated_cost > 0 && (
                      <span className="flex items-center gap-1 font-semibold text-slate-800">
                        <DollarSign className="h-3.5 w-3.5 text-emerald-600" />
                        ₹{item.estimated_cost.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="p-1.5 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  title="Delete activity"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
