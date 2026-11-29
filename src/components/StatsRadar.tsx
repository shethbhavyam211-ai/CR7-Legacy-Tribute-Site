import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Sparkles, TrendingDown, TrendingUp, Info } from 'lucide-react';
import { eraSkillsData } from '../data';

export default function StatsRadar() {
  const [eraAIndex, setEraAIndex] = useState<number>(2); // Prime Madrid default
  const [eraBIndex, setEraBIndex] = useState<number>(4); // Al Nassr Veteran comparison

  const eraA = eraSkillsData[eraAIndex];
  const eraB = eraSkillsData[eraBIndex];

  // Helper to map skill keys to readable titles
  const skillLabels: { [key: string]: string } = {
    pace: 'Pace & Acceleration',
    finishing: 'Finishing & Shooting',
    dribbling: 'Dribbling & Agility',
    heading: 'Aerial Power & Jump',
    freekicks: 'Free Kicks & Knuckleballs',
    physique: 'Physique & Stamina'
  };

  // Helper to generate SVG points for a 6-sided radar
  const getRadarPoints = (skills: { [key: string]: number }, size: number) => {
    const center = size / 2;
    const maxVal = 100;
    const radius = size * 0.4;
    const keys = ['pace', 'finishing', 'dribbling', 'heading', 'freekicks', 'physique'];
    
    return keys.map((key, i) => {
      const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2; // 60 degrees each
      const value = skills[key as keyof typeof skills] || 50;
      const r = (value / maxVal) * radius;
      const x = center + r * Math.cos(angle);
      const y = center + r * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');
  };

  const radarSize = 320;
  const radarCenter = radarSize / 2;
  const radarRadius = radarSize * 0.4;

  // Background hexagonal grid rings
  const gridRings = [0.25, 0.5, 0.75, 1];

  return (
    <section id="attributes" className="py-20 px-4 md:px-8 bg-black border-b border-zinc-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs text-amber-500 uppercase tracking-widest font-mono font-bold mb-3 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4" /> PLAYSTYLE ANALYZER
          </h2>
          <h3 className="text-3xl md:text-5xl font-black font-display text-white">
            PLAYSTYLE EVOLUTION
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto text-sm mt-3 font-light">
            Compare Ronaldo's attributes across different eras of his historic career. Observe how his physical attributes evolved over time.
          </p>
        </div>

        {/* Configuration Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Select Era A */}
          <div className="p-5 bg-cr7-card rounded-2xl border border-zinc-800 flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-mono font-semibold text-amber-500">
              Primary Era (Gold Shape)
            </label>
            <select
              id="era-a-select"
              value={eraAIndex}
              onChange={(e) => setEraAIndex(parseInt(e.target.value))}
              className="bg-zinc-950 text-white border border-zinc-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-amber-500"
            >
              {eraSkillsData.map((era, idx) => (
                <option key={idx} value={idx}>{era.era}</option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-1 italic font-light">
              "{eraSkillsData[eraAIndex].description}"
            </p>
          </div>

          {/* Select Era B */}
          <div className="p-5 bg-cr7-card rounded-2xl border border-zinc-800 flex flex-col gap-2">
            <label className="text-xs uppercase tracking-widest font-mono font-semibold text-red-500">
              Comparison Era (Red Outline)
            </label>
            <select
              id="era-b-select"
              value={eraBIndex}
              onChange={(e) => setEraBIndex(parseInt(e.target.value))}
              className="bg-zinc-950 text-white border border-zinc-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-red-500"
            >
              {eraSkillsData.map((era, idx) => (
                <option key={idx} value={idx}>{era.era}</option>
              ))}
            </select>
            <p className="text-xs text-gray-400 mt-1 italic font-light">
              "{eraSkillsData[eraBIndex].description}"
            </p>
          </div>
        </div>

        {/* Visualizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Radar Chart SVG representation */}
          <div className="lg:col-span-5 flex justify-center items-center p-6 bg-cr7-card rounded-3xl border border-zinc-800/80 shadow-inner relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_70%)]" />
            
            <svg width={radarSize} height={radarSize} className="relative z-10 overflow-visible">
              {/* Draw Grid Rings */}
              {gridRings.map((factor, rIdx) => {
                const points = Array.from({ length: 6 }).map((_, i) => {
                  const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2;
                  const r = radarRadius * factor;
                  const x = radarCenter + r * Math.cos(angle);
                  const y = radarCenter + r * Math.sin(angle);
                  return `${x},${y}`;
                }).join(' ');

                return (
                  <polygon
                    key={rIdx}
                    points={points}
                    fill="none"
                    stroke="#1F2833"
                    strokeWidth="1"
                    strokeDasharray={rIdx < 3 ? '4,4' : 'none'}
                  />
                );
              })}

              {/* Grid Axis Lines */}
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2;
                const x = radarCenter + radarRadius * Math.cos(angle);
                const y = radarCenter + radarRadius * Math.sin(angle);
                return (
                  <line
                    key={i}
                    x1={radarCenter}
                    y1={radarCenter}
                    x2={x}
                    y2={y}
                    stroke="#1F2833"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Grid Text Labels */}
              {['Pace', 'Finish', 'Dribble', 'Head', 'FK', 'Physique'].map((label, i) => {
                const angle = (i * 2 * Math.PI) / 6 - Math.PI / 2;
                const offsetFactor = 1.15;
                const x = radarCenter + (radarRadius * offsetFactor) * Math.cos(angle);
                const y = radarCenter + (radarRadius * offsetFactor) * Math.sin(angle);

                return (
                  <text
                    key={label}
                    x={x}
                    y={y + 4}
                    fill="#9CA3AF"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="JetBrains Mono"
                    textAnchor="middle"
                  >
                    {label.toUpperCase()}
                  </text>
                );
              })}

              {/* Draw Comparison Shape (Era B - outline) */}
              <motion.polygon
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.55 }}
                transition={{ duration: 0.4 }}
                points={getRadarPoints(eraB.skills, radarSize)}
                fill="none"
                stroke="#C8102E"
                strokeWidth="2"
                strokeDasharray="4,2"
              />

              {/* Draw Primary Shape (Era A - filled gold) */}
              <motion.polygon
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.25 }}
                transition={{ duration: 0.5 }}
                points={getRadarPoints(eraA.skills, radarSize)}
                fill="url(#goldGradient)"
              />
              <motion.polygon
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ duration: 0.5 }}
                points={getRadarPoints(eraA.skills, radarSize)}
                fill="none"
                stroke="#D4AF37"
                strokeWidth="2.5"
              />

              {/* Definitions */}
              <defs>
                <radialGradient id="goldGradient" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#AA7C11" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.6" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          {/* Comparative Progress Bars & Delta */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {Object.keys(eraA.skills).map((skillKey) => {
              const valA = eraA.skills[skillKey as keyof typeof eraA.skills];
              const valB = eraB.skills[skillKey as keyof typeof eraB.skills];
              const diff = valA - valB;

              return (
                <div key={skillKey} className="p-4 bg-zinc-950/60 rounded-2xl border border-zinc-900 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-gray-300 font-display text-sm">{skillLabels[skillKey]}</span>
                    
                    {/* Comparative Tag */}
                    <div className="flex items-center gap-3">
                      <span className="text-amber-400 font-mono font-bold">{valA} <span className="text-gray-600 text-[10px]">vs</span> <span className="text-red-500">{valB}</span></span>
                      
                      {diff !== 0 && (
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-0.5 font-bold ${
                          diff > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {diff > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                          {diff > 0 ? `+${diff}` : diff}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Dual Bar Display */}
                  <div className="relative h-2.5 w-full bg-zinc-900 rounded-full overflow-hidden">
                    {/* Comparative Bar (underneath) */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${valB}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="absolute top-0 left-0 h-full bg-red-600/30"
                    />
                    {/* Primary Bar (on top) */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${valA}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-600 to-amber-400"
                    />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
