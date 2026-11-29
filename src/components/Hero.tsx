import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy, Flag, Zap, Play, Volume2, Award, Flame } from 'lucide-react';
import { careerStats, cr7HeroAction } from '../data';
import { playExactSiuuuAudio } from '../utils/sound';
import confetti from 'canvas-confetti';

interface HeroProps {
  onSiuuuTriggered: () => void;
  siuuuCount: number;
}

export default function Hero({ onSiuuuTriggered, siuuuCount }: HeroProps) {
  const [activeStat, setActiveStat] = useState<number | null>(null);
  const [tickerStats, setTickerStats] = useState(careerStats.map(s => ({ ...s, current: 0 })));

  // Animate counters on load
  useEffect(() => {
    const intervals = careerStats.map((stat, idx) => {
      const step = Math.ceil(stat.value / 60); // Animate over 60 steps (~1 sec)
      return setInterval(() => {
        setTickerStats(prev => {
          const next = [...prev];
          if (next[idx].current < stat.value) {
            next[idx].current = Math.min(next[idx].current + step, stat.value);
          }
          return next;
        });
      }, 16);
    });

    return () => {
      intervals.forEach(clearInterval);
    };
  }, []);

  const [isPlayingSiuuu, setIsPlayingSiuuu] = useState(false);

  const triggerLocalSiuuu = () => {
    setIsPlayingSiuuu(true);
    playExactSiuuuAudio();

    // Confetti burst
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#FFF', '#C8102E', '#006633']
    });

    onSiuuuTriggered();

    setTimeout(() => {
      setIsPlayingSiuuu(false);
    }, 1200);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 md:px-8 py-12 md:py-20 overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-cr7-dark">
      {/* Abstract gold geometric mesh background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_50%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-3xl animate-pulse delay-1000" />

      {/* Decorative jersey #7 watermarked behind content */}
      <div className="absolute select-none pointer-events-none opacity-5 text-[28vw] md:text-[24vw] font-black font-display text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 tracking-tighter">
        7
      </div>

      <div className="relative max-w-6xl w-full z-10 flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-500 text-xs font-semibold tracking-widest uppercase mb-6 shadow-md glow-gold"
        >
          <Sparkles className="w-3.5 h-3.5" />
          The Ultimate Tribute
        </motion.div>

        {/* Brand Main Heading */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-5xl md:text-8xl font-black font-display tracking-tight leading-none mb-4"
        >
          CRISTIANO RONALDO
          <span className="block text-gradient-gold mt-2 font-black">THE LEGACY</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-400 max-w-2xl text-base md:text-lg font-light leading-relaxed mb-8"
        >
          A comprehensive celebration of the legendary Portuguese icon. 
          Discover the records, relive the milestones, and explore the attributes of the greatest goalscorer the world has ever seen.
        </motion.p>

        {/* Hero Image Showcase Frame */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl mb-10 group"
        >
          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-zinc-950">
            <img
              src={cr7HeroAction}
              alt="Cristiano Ronaldo SIUUU Celebration"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

            {/* Overlaid Badges on Image */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 text-left">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-amber-500 text-black font-black text-[10px] tracking-widest uppercase">
                  ALL-TIME NO. 1
                </span>
                <h3 className="text-lg md:text-2xl font-black font-display text-white mt-1 drop-shadow-md">
                  900+ Official Career Goals
                </h3>
              </div>
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-xs text-amber-400 font-mono">
                <Flame className="w-4 h-4 fill-amber-400" />
                <span>SIUUU Celebration</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interaction Button - SIUUU trigger */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 items-center mb-16"
        >
          <button
            id="hero-siuuu-btn"
            onClick={triggerLocalSiuuu}
            className={`group relative flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black font-display font-extrabold text-lg rounded-full shadow-xl transition-all duration-300 glow-gold cursor-pointer ${
              isPlayingSiuuu ? 'scale-110 ring-4 ring-amber-300 animate-pulse bg-gradient-to-r from-yellow-300 via-amber-400 to-yellow-500' : 'hover:scale-105'
            }`}
          >
            <span className="absolute inset-0 w-full h-full bg-white/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            <Volume2 className={`w-5 h-5 ${isPlayingSiuuu ? 'animate-ping' : 'animate-bounce'}`} />
            {isPlayingSiuuu ? 'SIUUUUU! ⚽🔥' : 'CHANT "SIUUU!"'}
          </button>

          <div className="flex flex-col items-start px-4 text-left">
            <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold font-mono">Global Celebration Meter</span>
            <span className="text-xl font-bold font-mono text-amber-500 flex items-center gap-1.5">
              <Zap className="w-4 h-4 fill-amber-500" />
              {siuuuCount.toLocaleString()} Celebrations
            </span>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {tickerStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
              onHoverStart={() => setActiveStat(index)}
              onHoverEnd={() => setActiveStat(null)}
              className="relative p-5 md:p-6 rounded-2xl bg-cr7-card border border-zinc-800/80 hover:border-amber-500/40 transition-all duration-300 group overflow-hidden cursor-help"
            >
              {/* Stat glow indicator */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="text-gray-400 font-mono text-xs uppercase tracking-widest mb-2 flex items-center justify-between">
                <span>{stat.label}</span>
              </div>

              <div className="text-3xl md:text-4xl font-black font-display text-white group-hover:text-amber-400 transition-colors">
                {stat.current}
                {stat.suffix}
              </div>

              <p className="text-[11px] md:text-xs text-gray-500 mt-2 line-clamp-2 transition-colors group-hover:text-gray-400">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
