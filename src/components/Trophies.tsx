import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Shield, Globe, Zap, Crown, Milestone, Layers, CheckCircle2 } from 'lucide-react';
import { trophiesData } from '../data';
import { Trophy as TrophyType } from '../types';

// Map icon string to Lucide component
const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'Award': return Award;
    case 'Trophy': return Trophy;
    case 'Globe': return Globe;
    case 'Zap': return Zap;
    case 'Shield': return Shield;
    case 'Milestone': return Milestone;
    case 'Crown': return Crown;
    default: return Trophy;
  }
};

export default function Trophies() {
  const [filter, setFilter] = useState<'all' | 'major' | 'minor'>('all');
  const [selectedTrophy, setSelectedTrophy] = useState<TrophyType | null>(null);

  const filteredTrophies = trophiesData.filter(t => {
    if (filter === 'all') return true;
    return t.importance === filter;
  });

  return (
    <section id="trophies" className="py-20 px-4 md:px-8 bg-gradient-to-b from-cr7-dark to-black">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs text-amber-500 uppercase tracking-widest font-mono font-bold mb-3 flex items-center justify-center gap-1.5">
            <Trophy className="w-4 h-4" /> THE CABINET OF GLORY
          </h2>
          <h3 className="text-3xl md:text-5xl font-black font-display text-white">
            THE TROPHY ROOM
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto text-sm mt-3 font-light">
            Filter and inspect his staggering trophy count. Touch any trophy card to display details and winning campaign years.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex justify-center items-center gap-3 mb-12">
          {(['all', 'major', 'minor'] as const).map((type) => (
            <button
              key={type}
              id={`filter-trophy-${type}`}
              onClick={() => {
                setFilter(type);
                setSelectedTrophy(null); // Clear selected
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider font-display transition-all border cursor-pointer ${
                filter === type
                  ? 'bg-amber-500 text-black border-amber-500 font-extrabold shadow-lg shadow-amber-500/20'
                  : 'bg-zinc-900 text-gray-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              {type === 'all' && 'All Awards'}
              {type === 'major' && 'Major Honors'}
              {type === 'minor' && 'Continental & Leagues'}
            </button>
          ))}
        </div>

        {/* Trophy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTrophies.map((trophy) => {
            const IconComp = getIconComponent(trophy.icon);
            const isSelected = selectedTrophy?.id === trophy.id;

            return (
              <motion.div
                layout
                key={trophy.id}
                id={`trophy-card-${trophy.id}`}
                onClick={() => setSelectedTrophy(isSelected ? null : trophy)}
                whileHover={{ y: -6 }}
                className={`rounded-3xl border transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-b from-amber-950/20 to-zinc-900 border-amber-500 glow-gold'
                    : 'bg-cr7-card border-zinc-800/80 hover:border-zinc-700 glow-gold-hover'
                }`}
              >
                {/* Trophy Image Header if available */}
                {trophy.imageUrl && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                    <img
                      src={trophy.imageUrl}
                      alt={trophy.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cr7-card via-cr7-card/40 to-transparent" />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  {/* Visual Accent */}
                  {isSelected && (
                    <div className="absolute top-0 right-0 w-12 h-12 bg-amber-500/10 rounded-bl-full flex items-center justify-center text-amber-500 z-10">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-amber-400">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div className="font-mono text-3xl font-black text-amber-400 flex items-center gap-1">
                        <span className="text-gray-600 text-xs font-normal">x</span>
                        {trophy.count}
                      </div>
                    </div>

                    <h4 className="text-lg font-bold font-display text-white group-hover:text-amber-300">
                      {trophy.name}
                    </h4>

                    <p className="text-xs text-gray-500 mt-2 line-clamp-3">
                      {trophy.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/60 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Campaigns</span>
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-widest font-mono hover:underline">
                      {isSelected ? 'Collapse' : 'Reveal Years'}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Trophy Modal / Detail View */}
        <AnimatePresence>
          {selectedTrophy && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-12 p-8 bg-cr7-card border border-amber-500/30 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {selectedTrophy.importance.toUpperCase()} HONOR
                    </span>
                    <span className="text-gray-500 text-xs font-mono">• {selectedTrophy.count} Titles Won</span>
                  </div>

                  <h4 className="text-2xl md:text-3xl font-extrabold font-display text-white">
                    {selectedTrophy.name}
                  </h4>
                  <p className="text-gray-400 text-sm mt-2 max-w-2xl font-light">
                    {selectedTrophy.description}
                  </p>
                </div>

                <div className="flex-shrink-0 bg-zinc-950 p-5 rounded-2xl border border-zinc-800 min-w-[240px]">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 block mb-3 border-b border-zinc-800 pb-2">
                    Winning Seasons / Years
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrophy.years.map((yr, index) => (
                      <span
                        key={index}
                        className="px-2.5 py-1 rounded-md text-xs font-semibold font-mono bg-zinc-900 border border-zinc-800 text-gray-300"
                      >
                        {yr}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
