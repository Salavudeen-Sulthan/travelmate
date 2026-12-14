import { insforge } from './insforge';
import { Expense, ExpenseCategory } from '../types';

const LOCAL_EXPENSES_KEY = 'travelmate_cached_expenses';

export const initialExpenses: Expense[] = [
  {
    id: 'exp-1',
    trip_id: 'trip-kerala-01',
    user_id: 'usr_demo',
    category: 'accommodation',
    description: 'Resort stay deposit Munnar',
    amount: 5000,
    currency: '₹',
    expense_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString(),
  },
  {
    id: 'exp-2',
    trip_id: 'trip-kerala-01',
    user_id: 'usr_demo',
    category: 'transport',
    description: 'Airport cab transfer & toll charges',
    amount: 2200,
    currency: '₹',
    expense_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString(),
  },
  {
    id: 'exp-3',
    trip_id: 'trip-kerala-01',
    user_id: 'usr_demo',
    category: 'food',
    description: 'Traditional Kerala Sadya for 2',
    amount: 1200,
    currency: '₹',
    expense_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString(),
  },
  {
    id: 'exp-4',
    trip_id: 'trip-kerala-01',
    user_id: 'usr_demo',
    category: 'activities',
    description: 'Eravikulam National Park Safari Tickets',
    amount: 900,
    currency: '₹',
    expense_date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString(),
  }
];

export const expensesService = {
  getLocalExpenses(): Expense[] {
    const raw = localStorage.getItem(LOCAL_EXPENSES_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_EXPENSES_KEY, JSON.stringify(initialExpenses));
      return initialExpenses;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialExpenses;
    }
  },

  setLocalExpenses(expenses: Expense[]) {
    localStorage.setItem(LOCAL_EXPENSES_KEY, JSON.stringify(expenses));
  },

  async getExpenses(tripId?: string, userId?: string): Promise<Expense[]> {
    try {
      let query = insforge.database.from('expenses').select('*').order('created_at', { ascending: false });
      if (tripId) {
        query = query.eq('trip_id', tripId);
      }
      if (userId) {
        query = query.eq('user_id', userId);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch {
      // ignore
    }
    let all = this.getLocalExpenses();
    if (tripId) {
      all = all.filter((e) => e.trip_id === tripId);
    }
    return all;
  },

  async addExpense(expense: Omit<Expense, 'id' | 'created_at'>): Promise<Expense> {
    const newExp: Expense = {
      ...expense,
      id: 'exp_' + Date.now(),
      created_at: new Date().toISOString(),
    };
    try {
      const { data, error } = await insforge.database
        .from('expenses')
        .insert([newExp]);
      if (!error && data && data[0]) {
        const created = data[0];
        const all = this.getLocalExpenses();
        this.setLocalExpenses([created, ...all]);
        return created;
      }
    } catch {
      // ignore
    }

    const all = this.getLocalExpenses();
    this.setLocalExpenses([newExp, ...all]);
    return newExp;
  },

  async deleteExpense(expenseId: string): Promise<boolean> {
    try {
      await insforge.database.from('expenses').delete().eq('id', expenseId);
    } catch {
      // ignore
    }
    const all = this.getLocalExpenses().filter((e) => e.id !== expenseId);
    this.setLocalExpenses(all);
    return true;
  },

  calculateCategoryBreakdown(expenses: Expense[]): { name: string; value: number; color: string }[] {
    const categoryColors: Record<ExpenseCategory, string> = {
      accommodation: '#0284c7', // Sky blue
      food: '#06D6A0',          // Emerald teal
      transport: '#F59E0B',     // Amber
      activities: '#8B5CF6',    // Purple
      shopping: '#EC4899',      // Pink
      emergency: '#EF4444',     // Red
      other: '#6B7280',         // Gray
    };

    const totals: Partial<Record<ExpenseCategory, number>> = {};
    expenses.forEach((e) => {
      totals[e.category] = (totals[e.category] || 0) + Number(e.amount);
    });

    return Object.entries(totals).map(([cat, val]) => ({
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
      value: val,
      color: categoryColors[cat as ExpenseCategory] || '#6B7280',
    }));
  },

  getBudgetAdvice(totalBudget: number, totalSpent: number, breakdown: { name: string; value: number }[]): string[] {
    const advice: string[] = [];
    if (totalBudget <= 0) return ['Set a trip budget to unlock AI Smart Budget Analysis and real-time alerts.'];

    const percentUsed = Math.round((totalSpent / totalBudget) * 100);
    if (percentUsed >= 90) {
      advice.push(`🚨 Critical Alert: You have used ${percentUsed}% of your total budget! Freeze non-essential shopping and switch to public transit.`);
    } else if (percentUsed >= 70) {
      advice.push(`⚠️ Caution: You have utilized ${percentUsed}% of your allocated budget. Consider dining at authentic local eateries to save.`);
    } else {
      advice.push(`✅ Great pacing! You have used ${percentUsed}% of your budget so far. You are well within your planned limits.`);
    }

    const foodExpense = breakdown.find((b) => b.name.toLowerCase() === 'food')?.value || 0;
    if (foodExpense > totalBudget * 0.4) {
      advice.push('💡 AI Tip: Dining accounts for over 40% of total expenses. Trying regional street food stalls can reduce food spend by up to 30%.');
    }

    const transportExpense = breakdown.find((b) => b.name.toLowerCase() === 'transport')?.value || 0;
    if (transportExpense > totalBudget * 0.3) {
      advice.push('💡 Transit Tip: Look into 3-day local day transit passes or shared rentals instead of on-demand private cabs.');
    }

    return advice;
  }
};
