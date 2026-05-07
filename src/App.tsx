/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import LandingPage from './components/LandingPage';
import CreatorDashboard from './components/CreatorDashboard';
import { LayoutDashboard, Home } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'creator'>('landing');

  return (
    <div className="selection:bg-brand selection:text-ink min-h-screen relative">
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-zinc-900/50 backdrop-blur-md p-1.5 rounded-full border border-zinc-800 z-[100] shadow-2xl">
        <button 
          onClick={() => setView('landing')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            view === 'landing' ? 'bg-brand text-ink shadow-lg' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Home size={14} /> Storefront
        </button>
        <button 
          onClick={() => setView('creator')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all ${
            view === 'creator' ? 'bg-brand text-ink shadow-lg' : 'text-zinc-400 hover:text-white'
          }`}
        >
          <LayoutDashboard size={14} /> CEO Hub
        </button>
      </div>

      {view === 'landing' ? <LandingPage /> : <CreatorDashboard />}
    </div>
  );
}
