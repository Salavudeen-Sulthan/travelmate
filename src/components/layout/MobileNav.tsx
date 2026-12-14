import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MapPin, Sparkles, Receipt, User } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const tabs = [
    { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Explore', path: '/explore', icon: MapPin },
    { name: 'AI Plan', path: '/ai-planner', icon: Sparkles, highlight: true },
    { name: 'Expenses', path: '/expenses', icon: Receipt },
    { name: 'Profile', path: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-slate-200/80 bg-white/95 backdrop-blur-md px-2 py-2">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <NavLink
              key={tab.path}
              to={tab.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-xl px-3 py-1 text-xs transition-colors ${
                  isActive
                    ? 'text-brand-600 font-bold'
                    : tab.highlight
                    ? 'text-brand-500 font-semibold'
                    : 'text-slate-500 hover:text-slate-900'
                }`
              }
            >
              <div className={`relative ${tab.highlight ? 'p-1 rounded-lg bg-brand-50 text-brand-600' : ''}`}>
                <Icon className="h-5 w-5" />
              </div>
              <span className="text-[10px] tracking-tight">{tab.name}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
