import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  MapPin,
  Sparkles,
  Bookmark,
  Receipt,
  UserCheck,
  Settings,
  PlusCircle,
  Plane,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { profile } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Explore Places', path: '/explore', icon: MapPin },
    { name: 'AI Trip Planner', path: '/ai-planner', icon: Sparkles, highlight: true },
    { name: 'Saved Places', path: '/saved-places', icon: Bookmark },
    { name: 'Expense Tracker', path: '/expenses', icon: Receipt },
    { name: 'My Profile', path: '/profile', icon: UserCheck },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200/80 bg-white min-h-[calc(100vh-4rem)] p-4 shrink-0">
      {/* Quick Action Button */}
      <div className="mb-6">
        <NavLink
          to="/create-trip"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-ocean-light px-4 py-3 text-sm font-semibold text-white shadow-md shadow-brand-500/25 hover:shadow-lg hover:shadow-brand-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <PlusCircle className="h-4 w-4" />
          <span>Plan New Trip</span>
        </NavLink>
      </div>

      {/* Main Navigation */}
      <nav className="space-y-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 font-semibold shadow-xs'
                    : item.highlight
                    ? 'text-brand-600 hover:bg-brand-50/60 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`
              }
            >
              <Icon
                className={`h-5 w-5 ${
                  item.highlight ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'
                }`}
              />
              <span>{item.name}</span>
              {item.highlight && (
                <span className="ml-auto rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold text-brand-700 uppercase tracking-wider">
                  AI
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Mini Profile Card at Bottom */}
      <div className="mt-auto pt-4 border-t border-slate-100">
        <NavLink
          to="/profile"
          className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50 transition-colors"
        >
          <img
            src={profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
            alt="User profile"
            className="h-10 w-10 rounded-full object-cover border border-brand-200"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-900 truncate">{profile?.full_name || 'Alex Traveler'}</p>
            <p className="text-[11px] text-slate-500 truncate">{profile?.home_city || 'Chennai, India'}</p>
          </div>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500" title="Online" />
        </NavLink>
      </div>
    </aside>
  );
};
