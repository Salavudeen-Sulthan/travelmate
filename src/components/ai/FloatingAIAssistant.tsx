import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, Bot, User, Minimize2, Maximize2 } from 'lucide-react';
import { aiService } from '../../services/ai';
import { AIConversationMessage } from '../../types';
import { useAuth } from '../../context/AuthContext';

export const FloatingAIAssistant: React.FC = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<AIConversationMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages(aiService.getLocalMessages());
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    setInput('');
    setIsLoading(true);

    try {
      await aiService.sendMessage(text, { userId: user?.id });
      setMessages(aiService.getLocalMessages());
    } catch (err) {
      console.error('AI chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    'What should I pack for Kerala?',
    'Where can I eat authentic South Indian food?',
    'Am I exceeding my trip budget?',
    'Plan a 3-day trip from Chennai',
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 lg:bottom-8 right-6 z-50 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-600 via-brand-500 to-ocean-teal px-4 py-3 text-white shadow-xl shadow-brand-500/30 hover:scale-105 active:scale-95 transition-all duration-200"
          title="Open AI Travel Assistant"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
            <Sparkles className="h-4 w-4 animate-spin-slow" />
          </div>
          <span className="text-sm font-bold tracking-tight pr-1">Ask AI Assistant</span>
          <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
        </button>
      )}

      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-20 lg:bottom-8 right-4 sm:right-6 z-50 flex flex-col w-[calc(100vw-2rem)] sm:w-[420px] h-[540px] max-h-[85vh] rounded-2xl bg-white border border-slate-200/80 shadow-2xl overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-navy-900 to-slate-900 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500 text-white shadow-xs">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-tight text-white flex items-center gap-1.5">
                  TravelMate AI Assistant
                  <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-1.5 py-0.2 text-[9px] font-bold">
                    Online
                  </span>
                </h4>
                <p className="text-[10px] text-slate-400">Context-Aware Travel Advisor</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/70 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.role === 'assistant' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-xs">
                    <Sparkles className="h-3 w-3" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                    m.role === 'user'
                      ? 'bg-brand-600 text-white shadow-xs shadow-brand-500/20'
                      : 'bg-white text-slate-800 border border-slate-200/80 shadow-xs'
                  }`}
                >
                  {m.message}
                </div>
                {m.role === 'user' && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-white">
                    <User className="h-3 w-3" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 items-center text-slate-400 text-xs py-1">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-white animate-spin">
                  <Sparkles className="h-3 w-3" />
                </div>
                <span>AI is thinking & planning...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="shrink-0 rounded-lg bg-slate-100 hover:bg-brand-50 hover:text-brand-700 text-slate-600 text-[11px] font-medium px-2.5 py-1 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 p-3 bg-white border-t border-slate-100"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about trips, stays, food, or budgets..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-all"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
