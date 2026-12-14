import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  DollarSign,
  Users,
  Sparkles,
  Plus,
  ArrowLeft,
  Receipt,
  CheckCircle2,
  Clock,
  Compass,
  Bookmark,
  Share2,
  Trash2,
} from 'lucide-react';
import { tripsService } from '../services/trips';
import { itineraryService } from '../services/itinerary';
import { expensesService } from '../services/expenses';
import { Trip, ItineraryItem, Expense, ActivityCategory } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { ItineraryDayView } from '../components/travel/ItineraryDayView';
import { ExpensePieChart } from '../components/charts/ExpensePieChart';
import { ExpenseDailyBarChart } from '../components/charts/ExpenseDailyBarChart';
import { AIItineraryGeneratorModal } from '../components/ai/AIItineraryGeneratorModal';
import { useAuth } from '../context/AuthContext';

export const TripDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [trip, setTrip] = useState<Trip | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [activeTab, setActiveTab] = useState<'itinerary' | 'expenses' | 'overview' | 'ai'>('itinerary');
  const [loading, setLoading] = useState(true);

  // Modals
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [isAddActivityOpen, setIsAddActivityOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [targetDay, setTargetDay] = useState(1);

  // Form State for new activity
  const [actTitle, setActTitle] = useState('');
  const [actTime, setActTime] = useState('10:00 AM');
  const [actLoc, setActLoc] = useState('');
  const [actDesc, setActDesc] = useState('');
  const [actCat, setActCat] = useState<ActivityCategory>('activity');
  const [actCost, setActCost] = useState(0);

  // Form State for new expense
  const [expDesc, setExpDesc] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expCat, setExpCat] = useState<any>('food');
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);

  const loadTripData = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const t = await tripsService.getTripById(id);
      setTrip(t);

      const itin = await itineraryService.getItinerary(id);
      setItinerary(itin);

      const exp = await expensesService.getExpenses(id, user?.id);
      setExpenses(exp);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTripData();
  }, [id, user]);

  const handleToggleComplete = async (itemId: string) => {
    await itineraryService.toggleComplete(itemId);
    if (id) {
      const items = await itineraryService.getItinerary(id);
      setItinerary(items);
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    await itineraryService.deleteItem(itemId);
    if (id) {
      const items = await itineraryService.getItinerary(id);
      setItinerary(items);
    }
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !actTitle) return;
    await itineraryService.addItem({
      trip_id: id,
      day_number: targetDay,
      time: actTime,
      title: actTitle,
      description: actDesc,
      location: actLoc,
      category: actCat,
      estimated_cost: Number(actCost),
      duration: '1-2 hours',
      completed: false,
    });
    setActTitle('');
    setActDesc('');
    setActLoc('');
    setActCost(0);
    setIsAddActivityOpen(false);
    loadTripData();
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !expDesc || !expAmount) return;
    await expensesService.addExpense({
      trip_id: id,
      user_id: user?.id || 'usr_demo',
      category: expCat,
      description: expDesc,
      amount: Number(expAmount),
      currency: '₹',
      expense_date: expDate,
    });
    setExpDesc('');
    setExpAmount('');
    setIsAddExpenseOpen(false);
    loadTripData();
  };

  if (loading) {
    return <div className="py-20 text-center text-slate-400 animate-pulse">Loading trip details...</div>;
  }

  if (!trip) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">Trip Not Found</h2>
        <Button variant="primary" className="mt-4" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  // Calculate days
  const start = new Date(trip.start_date);
  const end = new Date(trip.end_date);
  const totalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));

  // Group itinerary by day
  const daysArray = Array.from({ length: totalDays }, (_, i) => i + 1);

  // Expense stats
  const totalSpent = expenses.reduce((acc, e) => acc + Number(e.amount), 0);
  const budgetRemaining = trip.budget - totalSpent;
  const percentUsed = trip.budget > 0 ? Math.round((totalSpent / trip.budget) * 100) : 0;
  const breakdown = expensesService.calculateCategoryBreakdown(expenses);
  const budgetAdvice = expensesService.getBudgetAdvice(trip.budget, totalSpent, breakdown);

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl mx-auto pb-12">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/dashboard')}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Dashboard</span>
        </button>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Sparkles className="h-4 w-4 text-brand-600" />}
            onClick={() => setIsAIModalOpen(true)}
          >
            AI Itinerary Assistant
          </Button>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => setIsAddExpenseOpen(true)}
          >
            Add Expense
          </Button>
        </div>
      </div>

      {/* Hero Trip Header */}
      <div className="relative overflow-hidden rounded-3xl bg-slate-900 shadow-xl">
        <div className="relative aspect-21/8 sm:aspect-16/6 w-full overflow-hidden">
          <img
            src={trip.cover_image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80'}
            alt={trip.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-black/30" />

          {/* Overlay info */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-300 font-semibold mb-1">
                <MapPin className="h-3.5 w-3.5 text-brand-400" />
                <span>{trip.destination}</span>
                <span>•</span>
                <span>{trip.origin} → {trip.destination}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {trip.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-2">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {trip.start_date} → {trip.end_date} ({totalDays} Days)
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {trip.num_travelers} Traveler(s)
                </span>
                <span className="flex items-center gap-1 font-bold text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {trip.travel_style}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-black/50 backdrop-blur-md p-3.5 border border-white/10 text-right shrink-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-bold">Total Budget</span>
              <span className="text-xl font-black text-brand-300">₹{trip.budget.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'itinerary', label: 'Itinerary Timeline', count: itinerary.length },
          { id: 'expenses', label: 'Expenses & Budget', count: expenses.length },
          { id: 'overview', label: 'Trip Overview' },
          { id: 'ai', label: 'AI Travel Assistant' },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                active
                  ? 'bg-brand-600 text-white shadow-sm shadow-brand-500/25'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] font-black ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: ITINERARY */}
      {activeTab === 'itinerary' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-50/70 rounded-2xl p-4 border border-brand-100">
            <div>
              <h3 className="text-sm font-bold text-brand-950 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-brand-600" />
                AI Smart Itinerary Schedule
              </h3>
              <p className="text-xs text-brand-800/80 mt-0.5">
                Generate automatic hourly plans or add custom activities to each day.
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Sparkles className="h-3.5 w-3.5" />}
              onClick={() => setIsAIModalOpen(true)}
            >
              Generate / Rebuild AI Plan
            </Button>
          </div>

          {daysArray.map((dayNum) => {
            const dayItems = itinerary.filter((i) => i.day_number === dayNum);
            return (
              <ItineraryDayView
                key={dayNum}
                dayNumber={dayNum}
                items={dayItems}
                onToggleComplete={handleToggleComplete}
                onDeleteItem={handleDeleteItem}
                onAddItem={(d) => {
                  setTargetDay(d);
                  setIsAddActivityOpen(true);
                }}
              />
            );
          })}
        </div>
      )}

      {/* TAB 2: EXPENSES */}
      {activeTab === 'expenses' && (
        <div className="space-y-8">
          {/* Budget Health Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-semibold text-slate-400">Total Budget</span>
              <p className="text-xl font-black text-slate-900 mt-1">₹{trip.budget.toLocaleString('en-IN')}</p>
            </div>

            <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-semibold text-slate-400">Total Spent</span>
              <p className="text-xl font-black text-brand-600 mt-1">₹{totalSpent.toLocaleString('en-IN')}</p>
            </div>

            <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-semibold text-slate-400">Remaining</span>
              <p className={`text-xl font-black mt-1 ${budgetRemaining < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                ₹{budgetRemaining.toLocaleString('en-IN')}
              </p>
            </div>

            <div className="rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs">
              <span className="text-xs font-semibold text-slate-400">Budget Utilized</span>
              <p className="text-xl font-black text-slate-900 mt-1">{percentUsed}%</p>
              <div className="h-1.5 w-full rounded-full bg-slate-100 mt-2 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    percentUsed > 85 ? 'bg-rose-500' : percentUsed > 60 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${Math.min(100, percentUsed)}%` }}
                />
              </div>
            </div>
          </div>

          {/* AI Budget Advisor Alert Box */}
          <div className="rounded-2xl bg-gradient-to-r from-navy-900 to-slate-900 p-5 text-white shadow-md space-y-2">
            <h4 className="text-xs font-bold text-brand-300 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="h-4 w-4" />
              <span>AI Budget Intelligence Advisor</span>
            </h4>
            <div className="space-y-1.5 text-xs text-slate-200">
              {budgetAdvice.map((adv, idx) => (
                <p key={idx} className="leading-relaxed">{adv}</p>
              ))}
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Category Spending Breakdown
              </h4>
              <ExpensePieChart data={breakdown} />
            </div>

            <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Daily Spending Trend
              </h4>
              <ExpenseDailyBarChart
                data={expenses.map((e) => ({
                  date: e.expense_date?.slice(5) || 'Today',
                  amount: Number(e.amount),
                }))}
              />
            </div>
          </div>

          {/* Expenses Table */}
          <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h4 className="text-sm font-bold text-slate-900">Logged Trip Expenses</h4>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Plus className="h-3.5 w-3.5" />}
                onClick={() => setIsAddExpenseOpen(true)}
              >
                Add Expense
              </Button>
            </div>

            {expenses.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">No expenses recorded yet.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="p-3.5">Category</th>
                      <th className="p-3.5">Description</th>
                      <th className="p-3.5">Date</th>
                      <th className="p-3.5 text-right">Amount</th>
                      <th className="p-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {expenses.map((exp) => (
                      <tr key={exp.id} className="hover:bg-slate-50">
                        <td className="p-3.5">
                          <span className="capitalize font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                            {exp.category}
                          </span>
                        </td>
                        <td className="p-3.5 font-medium text-slate-900">{exp.description}</td>
                        <td className="p-3.5 text-slate-400">{exp.expense_date}</td>
                        <td className="p-3.5 text-right font-bold text-slate-900">
                          ₹{Number(exp.amount).toLocaleString('en-IN')}
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => expensesService.deleteExpense(exp.id).then(loadTripData)}
                            className="p-1 text-slate-300 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">Trip Specifications</h3>
              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Destination</span>
                  <span className="font-bold text-slate-900">{trip.destination}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Origin / Starting City</span>
                  <span className="font-bold text-slate-900">{trip.origin}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Dates</span>
                  <span className="font-bold text-slate-900">{trip.start_date} → {trip.end_date}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Travel Style</span>
                  <span className="font-bold text-brand-600">{trip.travel_style}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-400">Crew Size</span>
                  <span className="font-bold text-slate-900">{trip.num_travelers} Person(s)</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">Trip Interests</h3>
              <div className="flex flex-wrap gap-2">
                {trip.interests?.map((item, idx) => (
                  <span
                    key={idx}
                    className="rounded-xl bg-brand-50 border border-brand-200 px-3 py-1 text-xs font-semibold text-brand-700"
                  >
                    ✨ {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AI ASSISTANT */}
      {activeTab === 'ai' && (
        <div className="rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs text-center py-12 space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Sparkles className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Contextual AI Travel Assistant</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Ask specific questions about your itinerary in {trip.destination}, find nearby dining spots, or optimize your travel route.
          </p>
          <Button
            variant="primary"
            onClick={() =>
              navigate(
                `/ai-planner?prompt=${encodeURIComponent(
                  `Help me with my trip to ${trip.destination} for ${totalDays} days with a budget of ₹${trip.budget}`
                )}`
              )
            }
          >
            Launch Full AI Planner Workspace
          </Button>
        </div>
      )}

      {/* AI Itinerary Generator Modal */}
      <AIItineraryGeneratorModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        tripId={trip.id}
        destinationName={trip.destination}
        onGenerated={loadTripData}
      />

      {/* Add Custom Activity Modal */}
      <Modal
        isOpen={isAddActivityOpen}
        onClose={() => setIsAddActivityOpen(false)}
        title={`Add Activity to Day ${targetDay}`}
        subtitle={`Schedule a stop for ${trip.destination}`}
      >
        <form onSubmit={handleAddActivity} className="space-y-3.5 text-xs">
          <Input
            label="Activity Title"
            placeholder="e.g. Visit Tea Museum"
            value={actTitle}
            onChange={(e) => setActTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Time"
              placeholder="e.g. 10:30 AM"
              value={actTime}
              onChange={(e) => setActTime(e.target.value)}
              required
            />
            <Input
              label="Estimated Cost (₹)"
              type="number"
              value={actCost || ''}
              onChange={(e) => setActCost(Number(e.target.value))}
            />
          </div>

          <Input
            label="Location"
            placeholder="e.g. Old Munnar Town"
            value={actLoc}
            onChange={(e) => setActLoc(e.target.value)}
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Category
            </label>
            <select
              value={actCat}
              onChange={(e) => setActCat(e.target.value as any)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700"
            >
              <option value="activity">Activity</option>
              <option value="attraction">Sightseeing / Attraction</option>
              <option value="food">Food & Dining</option>
              <option value="hotel">Hotel / Stay</option>
              <option value="transport">Transport</option>
              <option value="shopping">Shopping</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Description / Notes
            </label>
            <textarea
              rows={2}
              value={actDesc}
              onChange={(e) => setActDesc(e.target.value)}
              placeholder="Add tickets, packing notes or guide contact..."
              className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <Button type="submit" variant="primary" className="w-full font-bold mt-2">
            Save Activity to Itinerary
          </Button>
        </form>
      </Modal>

      {/* Add Expense Modal */}
      <Modal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
        title="Add Trip Expense"
        subtitle={`Log spending for ${trip.title}`}
      >
        <form onSubmit={handleAddExpense} className="space-y-3.5 text-xs">
          <Input
            label="Expense Description"
            placeholder="e.g. Hotel deposit, Dinner at seafood shack..."
            value={expDesc}
            onChange={(e) => setExpDesc(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Amount (₹)"
              type="number"
              placeholder="e.g. 1500"
              value={expAmount}
              onChange={(e) => setExpAmount(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                Category
              </label>
              <select
                value={expCat}
                onChange={(e) => setExpCat(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700"
              >
                <option value="food">Food & Dining</option>
                <option value="accommodation">Accommodation</option>
                <option value="transport">Transport</option>
                <option value="activities">Activities & Entry Tickets</option>
                <option value="shopping">Shopping</option>
                <option value="emergency">Emergency</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <Input
            label="Date"
            type="date"
            value={expDate}
            onChange={(e) => setExpDate(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" className="w-full font-bold mt-2">
            Record Expense
          </Button>
        </form>
      </Modal>
    </div>
  );
};
