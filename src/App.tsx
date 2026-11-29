import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import AuraMoments from './components/AuraMoments';
import GoalScoringGallery from './components/GoalScoringGallery';
import Timeline from './components/Timeline';
import Trophies from './components/Trophies';
import StatsRadar from './components/StatsRadar';
import SiuuuSandbox from './components/SiuuuSandbox';
import TributeWall from './components/TributeWall';
import { Award, Zap, Star, ShieldAlert, Heart, Calendar } from 'lucide-react';

export default function App() {
  const [siuuuCount, setSiuuuCount] = useState<number>(707);

  // Load and synchronize local storage count on load
  useEffect(() => {
    const storedCount = localStorage.getItem('cr7_siuuu_count');
    if (storedCount) {
      setSiuuuCount(parseInt(storedCount));
    } else {
      localStorage.setItem('cr7_siuuu_count', '707');
    }
  }, []);

  const handleSiuuuTriggered = () => {
    setSiuuuCount(prev => {
      const next = prev + 1;
      localStorage.setItem('cr7_siuuu_count', next.toString());
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col justify-between selection:bg-amber-500 selection:text-black">
      
      {/* Premium Sticky Navigation Bar */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-900 px-4 md:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo Brand */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-600 to-yellow-500 text-black font-display font-black text-base">
              7
            </div>
            <span className="font-display font-extrabold text-sm tracking-widest text-white group-hover:text-amber-400 transition-colors">
              CR7 <span className="text-amber-500">LEGACY</span>
            </span>
          </div>

          {/* Nav Anchors */}
          <nav className="hidden md:flex items-center gap-6">
            {[
              { label: 'Aura Moments', id: 'aura-moments' },
              { label: 'Moments & Forms', id: 'goal-gallery' },
              { label: 'Timeline', id: 'timeline' },
              { label: 'Trophy Room', id: 'trophies' },
              { label: 'Playstyle', id: 'attributes' },
              { label: 'SIUUU Sandbox', id: 'sandbox' },
              { label: 'Guestbook', id: 'guestbook' },
            ].map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className="text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Quick Stats Indicator */}
          <div className="flex items-center gap-4">
            <button
              id="header-siuuu-counter"
              onClick={() => scrollToSection('sandbox')}
              className="px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-amber-500 hover:border-amber-500/30 transition-all font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              {siuuuCount.toLocaleString()} SIUUUs
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-grow">
        <Hero onSiuuuTriggered={handleSiuuuTriggered} siuuuCount={siuuuCount} />
        <AuraMoments />
        <GoalScoringGallery />
        <Timeline />
        <Trophies />
        <StatsRadar />
        <SiuuuSandbox onSiuuuTriggered={handleSiuuuTriggered} siuuuCount={siuuuCount} />
        <TributeWall />
      </main>

      {/* Footer Details */}
      <footer className="bg-cr7-dark border-t border-zinc-900 py-12 px-6 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-amber-500 text-black font-display font-black flex items-center justify-center text-xs">
              7
            </div>
            <span className="font-display font-black tracking-widest text-white text-xs">
              CR7 TRIBUTE SITE
            </span>
          </div>

          <p className="text-xs text-gray-500 max-w-md leading-relaxed font-light">
            This application is an unofficial, non-commercial fan tribute dedicated to celebrating the spectacular career and sportsmanship legacy of Cristiano Ronaldo dos Santos Aveiro (CR7). All trademarks belong to their respective owners.
          </p>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-600 uppercase tracking-widest border-t border-zinc-900 pt-6 w-full justify-center">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600 animate-pulse" />
            <span>for the beautiful game • 2026</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
