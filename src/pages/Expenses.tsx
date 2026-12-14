import React, { useState, useEffect } from 'react';
import {
  Receipt,
  Plus,
  DollarSign,
  TrendingUp,
  Filter,
  Trash2,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { expensesService } from '../services/expenses';
import { tripsService } from '../services/trips';
import { Expense, Trip, ExpenseCategory } from '../types';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { ExpensePieChart } from '../components/charts/ExpensePieChart';
import { ExpenseDailyBarChart } from '../components/charts/ExpenseDailyBarChart';
import { useAuth } from '../context/AuthContext';

export const Expenses: React.FC = () => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTripId, setSelectedTripId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Add Expense form
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [tripId, setTripId] = useState('');

  const loadData = async () => {
    const allTrips = await tripsService.getTrips(user?.id);
    setTrips(allTrips);
    if (allTrips.length > 0 && !tripId) {
      setTripId(allTrips[0].id);
    }

    const exp = await expensesService.getExpenses(undefined, user?.id);
    setExpenses(exp);
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const filteredExpenses = expenses.filter((e) => {
    const matchesTrip = selectedTripId === 'all' || e.trip_id === selectedTripId;
    const matchesCat = selectedCategory === 'all' || e.category === selectedCategory;
    return matchesTrip && matchesCat;
  });

  const totalSpent = filteredExpenses.reduce((acc, e) => acc + Number(e.amount), 0);
  const breakdown = expensesService.calculateCategoryBreakdown(filteredExpenses);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc || !amount) return;

    await expensesService.addExpense({
      trip_id: tripId || undefined,
      user_id: user?.id || 'usr_demo',
      category,
      description: desc,
      amount: Number(amount),
      currency: '₹',
      expense_date: date,
    });

    setDesc('');
    setAmount('');
    setIsAddOpen(false);
    loadData();
  };

  const handleDelete = async (id: string) => {
    await expensesService.deleteExpense(id);
    loadData();
  };

  return (
    <div className="space-y-8 animate-fade-in max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Travel Expense Tracker
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Monitor vacation expenses, categorize receipts, and maintain smart budget pacing
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          leftIcon={<Plus className="h-4 w-4" />}
          onClick={() => setIsAddOpen(true)}
        >
          Add Expense
        </Button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Total Filtered Spending</span>
          <p className="text-2xl font-black text-slate-900 mt-1">
            ₹{totalSpent.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1 mt-1">
            <TrendingUp className="h-3 w-3" /> Across {filteredExpenses.length} transactions
          </span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Top Spending Category</span>
          <p className="text-2xl font-black text-brand-600 mt-1">
            {breakdown.length > 0
              ? breakdown.sort((a, b) => b.value - a.value)[0].name
              : 'None'}
          </p>
          <span className="text-[11px] font-medium text-slate-500 mt-1">Highest expenditure</span>
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-400">Active Trips Logged</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{trips.length}</p>
          <span className="text-[11px] font-medium text-slate-500 mt-1">InsForge database sync</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 border border-slate-200/80 shadow-xs text-xs">
        <div className="flex items-center gap-3">
          <Filter className="h-4 w-4 text-slate-400" />
          <span className="font-semibold text-slate-700">Filter by Trip:</span>
          <select
            value={selectedTripId}
            onChange={(e) => setSelectedTripId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-800 focus:bg-white"
          >
            <option value="all">All Trips</option>
            {trips.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {['all', 'accommodation', 'food', 'transport', 'activities', 'shopping', 'other'].map(
            (cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1 font-semibold capitalize transition-colors ${
                  selectedCategory === cat
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Category Breakdown
          </h4>
          <ExpensePieChart data={breakdown} />
        </div>

        <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
            Daily Trend
          </h4>
          <ExpenseDailyBarChart
            data={filteredExpenses.map((e) => ({
              date: e.expense_date?.slice(5) || 'Today',
              amount: Number(e.amount),
            }))}
          />
        </div>
      </div>

      {/* Transactions Table */}
      <div className="rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900">Transaction History</h4>
          <span className="text-xs text-slate-400">{filteredExpenses.length} Records</span>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            No expenses found for selected filters.
          </div>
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
                {filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-slate-50 transition-colors">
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
                        onClick={() => handleDelete(exp.id)}
                        className="p-1 text-slate-300 hover:text-rose-600 transition-colors"
                        title="Delete expense"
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

      {/* Add Expense Modal */}
      <Modal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Record New Travel Expense"
        subtitle="Log spending to your trip budget"
      >
        <form onSubmit={handleAdd} className="space-y-3.5 text-xs">
          <div className="space-y-1.5">
            <label className="block font-semibold text-slate-700 uppercase tracking-wider">
              Associate with Trip
            </label>
            <select
              value={tripId}
              onChange={(e) => setTripId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700"
            >
              {trips.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Description"
            placeholder="e.g. Traditional Lunch, Taxi fare..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Amount (₹)"
              type="number"
              placeholder="e.g. 1200"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

            <div className="space-y-1.5">
              <label className="block font-semibold text-slate-700 uppercase tracking-wider">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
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
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" className="w-full font-bold mt-2">
            Save Expense
          </Button>
        </form>
      </Modal>
    </div>
  );
};
