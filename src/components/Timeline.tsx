import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Target, Award, Users, BookOpen, Star } from 'lucide-react';
import { timelineData } from '../data';

export default function Timeline() {
  const [selectedClubId, setSelectedClubId] = useState<string>('real_madrid');

  const selectedClub = timelineData.find(club => club.id === selectedClubId) || timelineData[2];

  return (
    <section id="timeline" className="py-20 px-4 md:px-8 bg-zinc-950 border-y border-zinc-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs text-amber-500 uppercase tracking-widest font-mono font-bold mb-3 flex items-center justify-center gap-1.5">
            <Calendar className="w-4 h-4" /> CHRONOLOGY OF THE G.O.A.T
          </h2>
          <h3 className="text-3xl md:text-5xl font-black font-display text-white">
            THE CAREER JOURNEY
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto text-sm mt-3 font-light">
            Click through his legendary timeline to witness how a teenager from Madeira conquered the world of football.
          </p>
        </div>

        {/* Club Horizontal Navigator */}
        <div className="flex overflow-x-auto pb-4 mb-12 no-scrollbar border-b border-zinc-800/60 justify-start md:justify-center gap-2">
          {timelineData.map((club) => {
            const isSelected = club.id === selectedClubId;
            return (
              <button
                key={club.id}
                id={`timeline-tab-${club.id}`}
                onClick={() => setSelectedClubId(club.id)}
                className={`relative px-6 py-4 flex-shrink-0 font-display font-bold text-sm tracking-wide transition-all rounded-t-xl cursor-pointer ${
                  isSelected 
                    ? 'text-amber-400 bg-cr7-card border border-b-0 border-zinc-800' 
                    : 'text-gray-500 hover:text-gray-200 hover:bg-zinc-900/30'
                }`}
              >
                {club.club.split(' (')[0]} {/* Simple name */}
                {isSelected && (
                  <motion.div 
                    layoutId="activeTimelineTabLine"
                    className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-amber-500"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedClubId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Club Identity & Text Card */}
            <div className="lg:col-span-7 bg-cr7-card p-6 md:p-8 rounded-3xl border border-zinc-800/80 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
              
              <div>
                {/* Year Badge & Title */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3.5 py-1 text-xs font-mono font-bold bg-zinc-900 border border-zinc-800 text-amber-400 rounded-full">
                    {selectedClub.years}
                  </span>
                  <div className={`w-3.5 h-3.5 rounded-full ${selectedClub.themeColor}`} />
                </div>

                {/* Club Visual Banner */}
                {selectedClub.imageUrl && (
                  <div className="relative aspect-[16/7] w-full rounded-2xl overflow-hidden mb-5 border border-zinc-800/80 bg-zinc-900">
                    <img
                      src={selectedClub.imageUrl}
                      alt={selectedClub.club}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-cr7-card via-transparent to-black/20" />
                  </div>
                )}

                <h4 className="text-3xl md:text-4xl font-extrabold font-display text-white mb-4">
                  {selectedClub.club}
                </h4>

                <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed mb-6">
                  {selectedClub.description}
                </p>
              </div>

              {/* Stats Block */}
              <div className="grid grid-cols-3 gap-4 p-4 md:p-5 rounded-2xl bg-zinc-950/60 border border-zinc-900/60 mt-4">
                <div className="text-center border-r border-zinc-800/50">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block mb-1">Appearances</span>
                  <span className="text-2xl md:text-3xl font-black font-display text-white">{selectedClub.appearances}</span>
                </div>
                <div className="text-center border-r border-zinc-800/50">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 flex items-center justify-center gap-1 mb-1">
                    <Target className="w-3 h-3" /> Goals
                  </span>
                  <span className="text-2xl md:text-3xl font-black font-display text-amber-400">{selectedClub.goals}</span>
                </div>
                <div className="text-center">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500 block mb-1">Assists</span>
                  <span className="text-2xl md:text-3xl font-black font-display text-white">{selectedClub.assists}</span>
                </div>
              </div>
            </div>

            {/* Major Achievements and Milestones Card */}
            <div className="lg:col-span-5 bg-zinc-900/40 p-6 md:p-8 rounded-3xl border border-zinc-800/60 flex flex-col justify-between">
              <div>
                <h5 className="text-lg font-bold font-display text-amber-500 mb-6 flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-500" />
                  KEY MILESTONES & HONORS
                </h5>

                <div className="space-y-3">
                  {selectedClub.achievements.map((ach, idx) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-cr7-card/50 border border-zinc-800/40 hover:bg-zinc-800/30 transition-colors"
                    >
                      <span className="mt-1 flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold">
                        ★
                      </span>
                      <span className="text-xs md:text-sm text-gray-300 font-medium">
                        {ach}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick Info footer */}
              <div className="mt-8 pt-4 border-t border-zinc-800/40 flex justify-between items-center text-xs text-gray-500">
                <span className="flex items-center gap-1.5 font-mono">
                  <Star className="w-3.5 h-3.5 text-amber-500" /> Goal Ratio:
                </span>
                <span className="font-bold text-gray-300 font-mono text-sm">
                  {selectedClub.appearances > 0 
                    ? (selectedClub.goals / selectedClub.appearances).toFixed(2) 
                    : '0.00'}{' '}
                  goals/game
                </span>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
