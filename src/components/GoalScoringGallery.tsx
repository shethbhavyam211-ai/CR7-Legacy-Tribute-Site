import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Flame, Target, Maximize2, X, ChevronRight, Zap, Award } from 'lucide-react';
import { goalFormMoments } from '../data';
import { GoalFormMoment } from '../types';

export default function GoalScoringGallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedMoment, setSelectedMoment] = useState<GoalFormMoment | null>(null);

  const categories = ['All', 'Acrobatic', 'Freekick', 'Achievement'];

  const filteredMoments = activeCategory === 'All'
    ? goalFormMoments
    : goalFormMoments.filter(m => m.category === activeCategory);

  return (
    <section id="goal-gallery" className="relative py-20 px-4 md:px-8 bg-zinc-950 border-t border-zinc-900/80 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold tracking-widest uppercase mb-4">
              <Flame className="w-3.5 h-3.5" />
              Iconic Moments & Forms
            </div>
            <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white">
              THE ART OF <span className="text-gradient-gold">SCORING & GLORY</span>
            </h2>
            <p className="text-gray-400 mt-2 text-sm md:text-base max-w-xl font-light">
              Explore the physics-defying acrobatics, signature knuckleballs, and immortal championship achievements that defined Cristiano Ronaldo's legacy.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20 font-bold'
                    : 'bg-zinc-900 border border-zinc-800 text-gray-400 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {cat === 'All' ? '⚡ All Achievements' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredMoments.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => setSelectedMoment(moment)}
              className="group relative bg-cr7-card border border-zinc-800/80 hover:border-amber-500/50 rounded-2xl overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Image Container with aspect ratio */}
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                <img
                  src={moment.image}
                  alt={moment.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-amber-400 text-[11px] font-semibold uppercase tracking-wider">
                  <Zap className="w-3 h-3 text-amber-400" />
                  {moment.category}
                </div>

                {/* Expand overlay button */}
                <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                {/* Metric Overlay Badge */}
                <div className="absolute bottom-4 left-4 z-10">
                  <div className="text-2xl font-black font-display text-amber-400 tracking-tight drop-shadow-md">
                    {moment.metric}
                  </div>
                  <div className="text-[10px] font-mono text-gray-300 uppercase tracking-widest font-semibold">
                    {moment.metricLabel}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <div className="text-xs text-amber-500/90 font-mono tracking-wider mb-1 flex items-center justify-between">
                  <span>{moment.matchInfo}</span>
                  <span className="text-gray-500">{moment.date}</span>
                </div>

                <h3 className="text-xl font-bold font-display text-white group-hover:text-amber-400 transition-colors">
                  {moment.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
                  {moment.description}
                </p>

                {/* Quick Key Stats Preview */}
                <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-zinc-800/80 text-[11px]">
                  {moment.keyStats.slice(0, 2).map((st, i) => (
                    <div key={i} className="bg-zinc-900/60 p-2 rounded-lg border border-zinc-800/50">
                      <div className="text-gray-500 text-[10px] font-mono uppercase">{st.label}</div>
                      <div className="text-white font-bold font-mono text-xs">{st.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-end text-xs font-semibold text-amber-500 group-hover:translate-x-1 transition-transform">
                  View Full Breakdown <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Lightbox for Selected Moment */}
      <AnimatePresence>
        {selectedMoment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative max-w-4xl w-full bg-zinc-900 border border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMoment(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/20 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Half */}
              <div className="md:w-1/2 relative min-h-[280px] bg-black">
                <img
                  src={selectedMoment.image}
                  alt={selectedMoment.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-black/30 md:hidden" />
                <div className="absolute bottom-4 left-4 z-10 md:hidden">
                  <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-bold uppercase">
                    {selectedMoment.category}
                  </span>
                </div>
              </div>

              {/* Modal Details Half */}
              <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
                <div>
                  <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase mb-3">
                    <Award className="w-3.5 h-3.5" />
                    {selectedMoment.category} Moment
                  </div>

                  <h3 className="text-2xl md:text-3xl font-black font-display text-white">
                    {selectedMoment.title}
                  </h3>
                  <div className="text-amber-500 text-xs font-mono font-medium mt-1">
                    {selectedMoment.subtitle}
                  </div>

                  <div className="my-4 p-3 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-gray-400">{selectedMoment.matchInfo}</span>
                    <span className="text-amber-400 font-bold">{selectedMoment.date}</span>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {selectedMoment.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest font-semibold mb-2">
                      Key Technical Metrics
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {selectedMoment.keyStats.map((st, i) => (
                        <div key={i} className="p-3 bg-zinc-950 rounded-xl border border-zinc-800">
                          <div className="text-[10px] text-gray-500 font-mono uppercase">{st.label}</div>
                          <div className="text-amber-400 font-bold font-mono text-sm">{st.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Trophy className="w-4 h-4 text-amber-500" />
                    <span>CR7 Tribute Archive</span>
                  </div>
                  <button
                    onClick={() => setSelectedMoment(null)}
                    className="px-5 py-2 bg-amber-500 text-black font-bold text-xs rounded-xl hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    Close Showcase
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
