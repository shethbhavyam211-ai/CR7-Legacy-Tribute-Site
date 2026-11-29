import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Sparkles, Volume2, Maximize2, ShieldAlert, Award, Zap, ChevronRight, X, Heart, Eye } from 'lucide-react';
import { auraMoments } from '../data';
import { AuraMoment } from '../types';
import { playExactSiuuuAudio } from '../utils/sound';

export default function AuraMoments() {
  const [selectedAura, setSelectedAura] = useState<AuraMoment | null>(null);
  const [activeAuraIndex, setActiveAuraIndex] = useState<number>(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  // Trigger exact SIUUU audio sound
  const playAuraSound = (_soundType: string) => {
    setIsPlayingAudio(true);
    playExactSiuuuAudio();
    setTimeout(() => {
      setIsPlayingAudio(false);
    }, 1500);
  };

  const currentFeatured = auraMoments[activeAuraIndex];

  return (
    <section id="aura-moments" className="relative py-24 px-4 md:px-8 bg-zinc-950 border-t border-amber-500/20 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-zinc-950 to-zinc-950 pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-red-500/20 border border-amber-500/40 text-amber-400 text-xs font-black tracking-widest uppercase mb-4 shadow-lg shadow-amber-500/10">
            <Flame className="w-4 h-4 fill-amber-400 animate-pulse" />
            PURE GOOSEBUMPS & UNRIVALED AURA
          </div>
          <h2 className="text-4xl md:text-6xl font-black font-display tracking-tight text-white uppercase">
            ICONIC <span className="text-gradient-gold">AURA MOMENTS</span>
          </h2>
          <p className="text-gray-400 mt-4 text-sm md:text-base font-light leading-relaxed">
            Witness the chilling moments of absolute dominance, cold composure, and spine-tingling authority that defined Cristiano Ronaldo's career.
          </p>
        </div>

        {/* Featured Main Spotlight Banner */}
        <div className="mb-16">
          <motion.div
            key={currentFeatured.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden border border-amber-500/40 bg-zinc-900 shadow-2xl group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
              {/* Image Column */}
              <div className="lg:col-span-7 relative overflow-hidden bg-black aspect-[16/10] lg:aspect-auto">
                <img
                  src={currentFeatured.image}
                  alt={currentFeatured.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-zinc-950/30 lg:to-zinc-950" />

                {/* Aura Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-amber-500/50 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider shadow-xl">
                  <Zap className="w-3.5 h-3.5 fill-amber-400" />
                  {currentFeatured.auraLevel}
                </div>

                {/* Sound trigger button */}
                <button
                  onClick={() => playAuraSound(currentFeatured.soundEffectText)}
                  className={`absolute bottom-4 left-4 z-10 flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black font-extrabold text-xs tracking-wider uppercase shadow-xl hover:bg-amber-400 transition-all cursor-pointer ${
                    isPlayingAudio ? 'animate-bounce bg-amber-300' : ''
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  {isPlayingAudio ? 'ROARING...' : `TRIGGER "${currentFeatured.soundEffectText}"`}
                </button>
              </div>

              {/* Text Info Column */}
              <div className="lg:col-span-5 p-6 md:p-10 flex flex-col justify-between bg-zinc-900/95 border-t lg:border-t-0 lg:border-l border-zinc-800/80">
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-3">
                    <span className="text-amber-400 font-bold">{currentFeatured.location}</span>
                    <span>{currentFeatured.date}</span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-black font-display text-white mb-4">
                    {currentFeatured.title}
                  </h3>

                  <blockquote className="p-4 rounded-xl bg-zinc-950 border-l-4 border-amber-500 text-amber-200/90 italic font-serif text-sm md:text-base mb-6 shadow-inner">
                    {currentFeatured.quote}
                  </blockquote>

                  <p className="text-gray-300 text-xs md:text-sm leading-relaxed mb-6">
                    {currentFeatured.context}
                  </p>

                  <div className="p-4 rounded-xl bg-red-950/30 border border-red-500/30">
                    <div className="text-[10px] font-mono text-red-400 uppercase tracking-widest font-bold flex items-center gap-1.5 mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-red-400" />
                      Goosebumps Factor
                    </div>
                    <p className="text-xs text-red-200/90 font-medium">
                      {currentFeatured.goosebumpFactor}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-800 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {auraMoments.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveAuraIndex(i)}
                        className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                          activeAuraIndex === i ? 'bg-amber-500 w-8' : 'bg-zinc-700 hover:bg-zinc-500'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedAura(currentFeatured)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider border border-zinc-700 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Expand Cinema View
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Cards Grid of Aura Moments */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {auraMoments.map((moment, idx) => (
            <motion.div
              key={moment.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              onClick={() => {
                setActiveAuraIndex(idx);
                setSelectedAura(moment);
              }}
              className={`group relative rounded-2xl overflow-hidden bg-cr7-card border cursor-pointer transition-all duration-500 hover:-translate-y-2 ${
                activeAuraIndex === idx
                  ? 'border-amber-500 shadow-xl shadow-amber-500/10'
                  : 'border-zinc-800 hover:border-amber-500/50'
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-zinc-950">
                <img
                  src={moment.image}
                  alt={moment.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-amber-400 font-mono text-[10px] font-bold uppercase">
                  {moment.auraLevel}
                </div>
              </div>

              <div className="p-5">
                <div className="text-[11px] font-mono text-amber-500/90 font-medium mb-1">
                  {moment.location}
                </div>
                <h4 className="text-lg font-extrabold font-display text-white group-hover:text-amber-400 transition-colors">
                  {moment.title}
                </h4>
                <p className="text-xs text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                  {moment.context}
                </p>

                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-semibold text-amber-400 group-hover:translate-x-1 transition-transform">
                  <span>Feel the Aura</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Immersive Lightbox Modal */}
      <AnimatePresence>
        {selectedAura && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative max-w-5xl w-full bg-zinc-950 border border-amber-500/50 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedAura(null)}
                className="absolute top-5 right-5 z-30 w-11 h-11 rounded-full bg-black/80 border border-white/20 flex items-center justify-center text-white hover:bg-amber-500 hover:text-black transition-colors cursor-pointer shadow-xl"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Modal Image Half */}
              <div className="md:w-3/5 relative min-h-[320px] bg-black">
                <img
                  src={selectedAura.image}
                  alt={selectedAura.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-black/40" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500 text-black text-xs font-black uppercase tracking-wider mb-2">
                    <Flame className="w-4 h-4" />
                    {selectedAura.auraLevel}
                  </div>
                  <h3 className="text-2xl md:text-4xl font-black font-display text-white drop-shadow-md">
                    {selectedAura.title}
                  </h3>
                </div>
              </div>

              {/* Modal Details Half */}
              <div className="md:w-2/5 p-6 md:p-8 overflow-y-auto flex flex-col justify-between bg-zinc-950">
                <div>
                  <div className="text-xs font-mono text-amber-400 font-bold mb-1">
                    {selectedAura.location} • {selectedAura.date}
                  </div>

                  <blockquote className="my-4 p-4 rounded-xl bg-zinc-900 border-l-4 border-amber-500 text-amber-200 italic font-serif text-sm">
                    {selectedAura.quote}
                  </blockquote>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs font-mono uppercase text-gray-500 tracking-widest font-bold mb-1">
                        Historical Context
                      </h4>
                      <p className="text-xs md:text-sm text-gray-300 leading-relaxed">
                        {selectedAura.context}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30">
                      <h4 className="text-xs font-mono uppercase text-red-400 tracking-widest font-bold mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Why It Gives Goosebumps
                      </h4>
                      <p className="text-xs text-red-200/90 leading-relaxed">
                        {selectedAura.goosebumpFactor}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                  <button
                    onClick={() => playAuraSound(selectedAura.soundEffectText)}
                    className="px-4 py-2 bg-amber-500 text-black font-black text-xs rounded-xl hover:bg-amber-400 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    Play Chant
                  </button>
                  <button
                    onClick={() => setSelectedAura(null)}
                    className="px-4 py-2 bg-zinc-800 text-gray-300 font-bold text-xs rounded-xl hover:bg-zinc-700 transition-colors cursor-pointer"
                  >
                    Close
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
