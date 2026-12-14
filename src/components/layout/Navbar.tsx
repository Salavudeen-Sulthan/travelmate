import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Sparkles, User, LogOut, PlusCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-600 to-ocean-light text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <Compass className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-black tracking-tight text-slate-900 leading-none">
              Travel<span className="text-brand-600">Mate</span>
            </span>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest leading-none mt-0.5">
              AI Companion
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/explore"
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                Explore
              </Link>
              <Link
                to="/ai-planner"
                className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1.5 font-semibold"
              >
                <Sparkles className="h-4 w-4" />
                AI Planner
              </Link>
              <Link
                to="/saved-places"
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                Saved Places
              </Link>
              <Link
                to="/expenses"
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                Expenses
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/explore"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Explore Destinations
              </Link>
            </>
          )}
        </nav>

        {/* User / Action Buttons */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<PlusCircle className="h-4 w-4" />}
                onClick={() => navigate('/create-trip')}
                className="hidden sm:inline-flex"
              >
                New Trip
              </Button>

              <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-100 transition-colors"
                  title="My Profile"
                >
                  <img
                    src={profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                    alt={profile?.full_name || 'User Avatar'}
                    className="h-8 w-8 rounded-full object-cover border border-brand-200"
                  />
                  <span className="hidden lg:block text-xs font-semibold text-slate-800 max-w-[100px] truncate">
                    {profile?.full_name || 'My Profile'}
                  </span>
                </Link>

                <button
                  onClick={() => logout().then(() => navigate('/'))}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="primary" size="sm" rightIcon={<Sparkles className="h-4 w-4" />}>
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
