import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useCompare } from '../context/CompareContext';

export default function FloatingAIWidget() {
  const location = useLocation();
  const { comparedCars, isDrawerOpen } = useCompare();

  // Hide on AI Matchmaker page itself
  if (location.pathname === '/ai-matchmaker') return null;

  // Hide if comparison drawer is currently visible on any page except /compare (where the drawer is hidden)
  if (comparedCars.length > 0 && isDrawerOpen && location.pathname !== '/compare') {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Link
        to="/ai-matchmaker"
        className="group inline-flex items-center space-x-2.5 px-4 py-3 bg-black hover:bg-zinc-800 text-white rounded-full shadow-2xl border border-zinc-700/60 hover:scale-105 active:scale-95 transition-all"
        title="Open AI Car Matchmaker & Advisor"
      >
        <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
        <Sparkles className="w-4 h-4 text-white" />
        <span className="text-xs font-black tracking-wide hidden sm:inline">
          Ask AI Advisor
        </span>
      </Link>
    </div>
  );
}
