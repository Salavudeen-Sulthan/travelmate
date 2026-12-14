import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Server,
  Database,
  Key,
  Bell,
  Globe,
  Trash2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Settings: React.FC = () => {
  const [currency, setCurrency] = useState('₹ (INR)');
  const [aiModel, setAiModel] = useState('OpenRouter / OpenAI (Travel Engine)');
  const [notifications, setNotifications] = useState(true);
  const [statusOk, setStatusOk] = useState(true);

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          Application Settings
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Backend services, AI integrations, regional preferences, and security
        </p>
      </div>

      <div className="space-y-6">
        {/* Backend & Database Status Card */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Server className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">InsForge Cloud Backend</h3>
                <p className="text-xs text-slate-500">Project: Travel-mate (w65h4ifn.us-east)</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Connected
            </span>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200/80 text-xs space-y-2 text-slate-600">
            <div className="flex justify-between">
              <span className="text-slate-400">API Endpoint</span>
              <span className="font-mono font-medium text-slate-800">https://w65h4ifn.us-east.insforge.app</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">PostgreSQL Database</span>
              <span className="font-medium text-emerald-700">7 Active Tables (profiles, trips, destinations...)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Authentication</span>
              <span className="font-medium text-slate-800">InsForge Auth (Email / OAuth)</span>
            </div>
          </div>
        </div>

        {/* AI & Model Gateway Settings */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">AI Intelligence Engine</h3>
              <p className="text-xs text-slate-500">Configured via InsForge Model Gateway</p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1.5">
              <label className="block font-semibold text-slate-700 uppercase tracking-wider">
                Default AI Model Provider
              </label>
              <select
                value={aiModel}
                onChange={(e) => setAiModel(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700 focus:bg-white"
              >
                <option value="OpenRouter / OpenAI (Travel Engine)">InsForge Model Gateway (OpenRouter AI)</option>
                <option value="Anthropic Claude 3.5 Sonnet">Claude 3.5 Sonnet</option>
                <option value="GPT-4o Mini">GPT-4o Mini</option>
              </select>
            </div>
          </div>
        </div>

        {/* Regional & Currency Preferences */}
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Globe className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Localization & Currency</h3>
              <p className="text-xs text-slate-500">Manage display formatting</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="block font-semibold text-slate-700 uppercase tracking-wider">
                Primary Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-700"
              >
                <option value="₹ (INR)">₹ INR (Indian Rupee)</option>
                <option value="$ (USD)">$ USD (US Dollar)</option>
                <option value="€ (EUR)">€ EUR (Euro)</option>
                <option value="£ (GBP)">£ GBP (British Pound)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block font-semibold text-slate-700 uppercase tracking-wider">
                Notifications
              </label>
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="notif"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="h-4 w-4 rounded accent-brand-600 cursor-pointer"
                />
                <label htmlFor="notif" className="text-slate-700 font-medium cursor-pointer">
                  Enable budget alert notifications
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
